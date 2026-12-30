import { test, expect } from "@playwright/test";
test("build a kit from the campaign", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Shop the look", { exact: true }).click();
  const panel = page.getByRole("dialog");
  await panel.locator("select").nth(0).selectOption("M");
  await panel.locator("select").nth(1).selectOption("9");
  await panel.getByRole("button", { name: /Add 3 to bag/ }).click();
  await expect(panel.getByText("Your bag (3)", { exact: true })).toBeVisible();
  await expect(panel.locator(".summary")).toContainText("$560.00");
});
test("compare, inspect features and persist preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/shop");
  await page.getByLabel("Compare Ridgeline Shell").click();
  await page.getByLabel("Compare Switchback Low").click();
  await page.getByText("Compare (2)").click();
  await expect(page.getByText("345 g")).toBeVisible();
  await page.getByRole("link", { name: "Ridgeline Shell" }).click();
  await page.getByText("Explore details").click();
  await page.getByLabel("Adjustable hood").click();
  await expect(page.getByText(/Pull the toggles/)).toBeVisible();
  await page.getByText("Switch to dark").click();
  await page.reload();
  await expect(page.getByText("Switch to light")).toBeVisible();
});
test("all public pages and product images load", async ({ page, request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = Array.from(
    xml.matchAll(/<loc>(.*?)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  expect(paths.length).toBeGreaterThan(15);
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }
  await page.goto("/shop");
  await page.locator("main img").evaluateAll((images) =>
    Promise.all(
      images.map((i) => {
        const img = i as HTMLImageElement;
        img.loading = "eager";
        return img.decode();
      }),
    ),
  );
});
