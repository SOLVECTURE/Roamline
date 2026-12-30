import { expect, test } from "@playwright/test";

const intro = 'button[aria-label="Skip Roamline introduction"]';

test("the intro plays on entry and refresh, then stays out of client navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const curtain = page.locator(intro);
  await page.goto("/", { waitUntil: "commit" });
  await expect(curtain).toBeVisible();
  await expect(curtain).toBeHidden();
  await page.reload({ waitUntil: "commit" });
  await expect(curtain).toBeVisible();
  await curtain.click();
  await expect(curtain).toHaveCount(0, { timeout: 1000 });
  await page
    .getByRole("link", { name: "Shop the collection", exact: true })
    .click();
  await expect(page).toHaveURL(/\/shop$/);
  await expect(curtain).toHaveCount(0);
});

test("reduced motion goes straight to the store", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(intro)).toBeHidden();
  await expect(page.locator("h1 b").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});
