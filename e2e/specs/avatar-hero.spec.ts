import { expect, test } from "@playwright/test";

test("hero shows the circular avatar image, loaded with alt text", async ({
  page,
}) => {
  await page.goto("/");

  const hero = page.locator("section#home");
  const avatar = hero.getByRole("img", {
    name: "Ilustración de Héctor Rodríguez Tovar: hombre con gafas, barba y sudadera negra",
  });

  await expect(avatar).toBeVisible();
  await expect(avatar).toHaveAttribute("alt", /.+/);
  await expect
    .poll(() => avatar.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);

  // Circular shape: computed radius (rounded-full = 9999px) must be at least half the box width.
  const shape = await avatar.evaluate((img) => ({
    radius: parseFloat(getComputedStyle(img).borderRadius),
    width: img.getBoundingClientRect().width,
  }));
  expect(shape.width).toBeGreaterThan(0);
  expect(shape.radius).toBeGreaterThanOrEqual(shape.width / 2);
});
