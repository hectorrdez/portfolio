import { expect, test } from "@playwright/test";

test("header logo still links to home and shows the loaded avatar", async ({
  page,
}) => {
  await page.goto("/");
  const header = page.getByRole("banner");
  const logo = header.getByRole("link", {
    name: "Héctor Rodríguez Tovar - Inicio",
  });

  await expect(logo).toHaveAttribute("href", "#home");

  const avatar = logo.locator("img");
  await expect(avatar).toBeVisible();
  await expect
    .poll(() => avatar.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
});

test("header logo tap target is at least 44x44", async ({ page }) => {
  await page.goto("/");
  const logo = page
    .getByRole("banner")
    .getByRole("link", { name: "Héctor Rodríguez Tovar - Inicio" });

  const box = await logo.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
});

test.describe("mobile viewport", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("header does not overflow horizontally at 375px", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("banner")).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
