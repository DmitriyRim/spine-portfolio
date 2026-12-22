import { expect, test } from "@playwright/test";

test.use({
  contextOptions: { reducedMotion: "no-preference" },
  launchOptions: { args: ["--use-angle=swiftshader"] },
});

test("scrolling away and back keeps the same scarab canvas", async ({
  page,
}) => {
  await page.goto("./", { waitUntil: "domcontentloaded" });
  const stage = page.locator(".scarab-player");
  const canvas = stage.locator("canvas");
  await stage.scrollIntoViewIfNeeded();
  await expect(canvas).toBeVisible({ timeout: 15000 });
  const original = await canvas.elementHandle();
  for (let i = 0; i < 3; i++) {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(stage).not.toBeInViewport();
    await stage.scrollIntoViewIfNeeded();
    await expect(stage).toBeInViewport();
    await expect(stage.locator("img")).toHaveCount(0);
    expect(
      await canvas.evaluate((node, first) => node === first, original),
    ).toBe(true);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(stage.locator("img")).toBeVisible();
  await expect(canvas).toHaveCount(0);
});
