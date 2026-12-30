import { expect, test } from "@playwright/test";

test("scroll reveals products in sequence only on first entry", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const cards = page.locator("article.card");
  await expect(cards.first()).toHaveAttribute("data-scroll", "waiting");
  await expect(page.getByLabel("Skip Roamline introduction")).toBeHidden();
  await page.evaluate(() => {
    document.addEventListener("animationstart", (event) => {
      if (event.animationName !== "scroll-rise") return;
      const el = event.target as HTMLElement;
      const value = getComputedStyle(el).animationDelay;
      el.dataset.delays = (el.dataset.delays || "") + value;
    });
  });
  const showCards = () =>
    cards
      .first()
      .evaluate((el) =>
        el.scrollIntoView({ block: "center", behavior: "instant" }),
      );
  await showCards();
  await expect(cards.nth(1)).toHaveAttribute("data-scroll", "seen");
  await expect(cards.first()).toHaveAttribute("data-delays", "0s");
  await expect(cards.nth(1)).toHaveAttribute("data-delays", "0.075s");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(cards.first()).not.toBeInViewport();
  await showCards();
  await expect(cards.first()).toBeInViewport();
  await expect(cards.first()).toHaveCSS("animation-name", "none");
  await expect(cards.first()).toHaveCSS("opacity", "1");
});

test("motion preferences and keyboard focus keep links readable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const card = page.locator("article.card").first();
  await expect(card).toHaveAttribute("data-scroll", "waiting");
  await expect(page.getByLabel("Skip Roamline introduction")).toBeHidden();
  await card.locator("a").first().focus();
  await expect(card).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".story-photo")).toHaveCSS("opacity", "1");
  await page.locator(".story-photo").scrollIntoViewIfNeeded();
  await expect(page.locator(".story-photo")).toHaveCSS(
    "animation-name",
    "none",
  );
});
