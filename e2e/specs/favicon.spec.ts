import { expect, test } from "@playwright/test";

test("landing page links and serves both favicon assets", async ({ page, request }) => {
  await page.goto("/");

  const icon = page.locator('link[rel="icon"]');
  const appleIcon = page.locator('link[rel="apple-touch-icon"]');
  await expect(icon).toHaveCount(1);
  await expect(icon).toHaveAttribute("href", "/favicon.svg");
  await expect(appleIcon).toHaveCount(1);
  await expect(appleIcon).toHaveAttribute("href", "/apple-touch-icon.png");

  const [svg, png] = await Promise.all([
    request.get("/favicon.svg", { maxRedirects: 0 }),
    request.get("/apple-touch-icon.png", { maxRedirects: 0 }),
  ]);
  expect(svg.status()).toBe(200);
  expect(svg.headers()["content-type"]).toMatch(/^image\/svg\+xml(?:;|$)/i);
  const markup = await svg.text();
  expect(markup).toContain("#4edea3");
  expect(markup).toContain("#b4c5ff");

  expect(png.status()).toBe(200);
  expect(png.headers()["content-type"]).toMatch(/^image\/png(?:;|$)/i);
  const body = await png.body();
  expect(body.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(body.toString("ascii", 12, 16)).toBe("IHDR");
  expect([body.readUInt32BE(16), body.readUInt32BE(20)]).toEqual([180, 180]);
});
