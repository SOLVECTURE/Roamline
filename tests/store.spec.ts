import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("shop shows products immediately and preserves category on reset", async ({
  page,
}, info) => {
  await page.goto("/shop/footwear");
  const first = page.locator(".cardPhoto").first();
  await expect(first).toBeInViewport();
  const mobile = info.project.name === "phone";
  if (mobile)
    await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page
    .getByRole("button", { name: "Reset", exact: true })
    .first()
    .click();
  if (mobile) await page.getByText("Show 1 product", { exact: true }).click();
  await expect(page.locator("article.card")).toHaveCount(1);
  await first.locator("a").click();
  await page.getByText("Size guide", { exact: true }).click();
  await expect(page.getByText(/heel to longest toe/)).toBeVisible();
});
test("filter state is shareable", async ({ page }, info) => {
  await page.goto("/shop");
  const mobile = info.project.name === "phone";
  if (mobile)
    await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.getByRole("button", { name: "Ember", exact: true }).click();
  if (mobile) await page.getByText("Show 1 product", { exact: true }).click();
  await expect(page).toHaveURL(/color=Ember/);
  await page.reload();
  await expect(page.locator(".card")).toHaveCount(1);
});
test("search, quick add, undo and guest checkout", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("searchbox").fill("shoes");
  await expect(dialog.getByText("Switchback Low")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await page
    .getByRole("button", { name: "Quick view Ridgeline Shell" })
    .first()
    .click();
  await dialog.getByRole("button", { name: "M", exact: true }).click();
  await dialog.getByText("Add to bag", { exact: true }).click();
  await dialog.getByText("Remove", { exact: true }).click();
  await dialog.getByText("Undo").click();
  await dialog.getByText("Guest checkout").click();
  for (const [name, value] of Object.entries({
    email: "test@example.com",
    name: "Demo Test",
    street: "1 Demo Way",
    city: "Portland",
    state: "OR",
    zip: "97201",
  }))
    await page.locator("input[name=" + name + "]").fill(value);
  await page.getByText("Continue to payment").click();
  await page.getByText("Review order", { exact: true }).click();
  await expect(page.locator(".summary")).toContainText("$248.00");
  await page.getByText("Place demo order").click();
  await expect(
    page.getByText(/Your demo order has been recorded/),
  ).toBeVisible();
  await page.goto("/bag");
  await expect(page.locator("h1")).toHaveText(/empty/i);
});
test("no false confirmation", async ({ page }) => {
  await page.goto("/checkout/confirmation");
  await expect(page.locator("h1")).toHaveText(/no order/i);
});
test("wishlist, color and gallery", async ({ page }) => {
  await page.goto("/product/ridgeline-shell");
  await page.getByLabel("Toggle wishlist").click();
  await page.getByLabel("Pine", { exact: true }).click();
  await expect(page.locator(".crop img")).toHaveAttribute("alt", /Pine/);
  await page.getByRole("button", { name: "Next photo" }).click();
  await page.getByLabel("Enlarge image").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/wishlist");
  await expect(page.locator(".card")).toHaveCount(1);
});
test("layout and accessibility", async ({ page }) => {
  for (const path of [
    "/",
    "/shop",
    "/product/ridgeline-shell",
    "/story",
    "/account",
    "/bag",
  ]) {
    await page.goto(path);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth),
    ).toBe(true);
    const result = await new AxeBuilder({ page }).setLegacyMode(true).analyze();
    expect(
      result.violations.map((v) => v.id),
      path,
    ).toEqual([]);
  }
});
