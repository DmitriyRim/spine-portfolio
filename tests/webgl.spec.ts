import { expect, test } from "@playwright/test";
test.use({
  launchOptions: { args: ["--disable-webgl"] },
  contextOptions: { reducedMotion: "no-preference" },
});
test("the gallery stays usable when the player fails", async ({ page }) => {
  await page.goto("./", { waitUntil: "domcontentloaded" });
  const stage = page.locator(".scarab-player");
  const loaded = page.waitForResponse(/ScarabPlayer-.*\.js/);
  await stage.scrollIntoViewIfNeeded();
  await loaded;
  await expect(stage.locator("img")).toBeVisible();
  await page
    .locator("#animation-showroom")
    .getByRole("button", { name: "Meta", exact: true })
    .click();
  await expect(page.locator(".animation-showroom__thumb")).toHaveCount(2);
});
