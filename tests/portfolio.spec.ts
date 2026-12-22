import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("./", { waitUntil: "domcontentloaded" });
});

test("language persists across reloads and routes", async ({ page }) => {
  await page.getByRole("button", { name: "RU", exact: true }).click();
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");
  await page.locator("footer").getByRole("link", { name: "Обо мне" }).click();
  await expect(page.locator("h1")).toHaveText("Наталия Крайнова");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Natalia Krainova");
  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "Back to works" }).click();
  await expect(page.locator("#selected-works")).toBeInViewport();
});

test("modal contains focus and keeps native video shortcuts", async ({
  page,
}) => {
  const card = page.locator(".selected-work-card button").first();
  await card.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Close video" });
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button").last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("ArrowRight");
  const video = dialog.locator("video");
  await expect(video).toHaveAttribute("src", /gameplay-01-full/);
  await video.focus();
  await page.keyboard.press("ArrowRight");
  await expect(video).toHaveAttribute("src", /gameplay-01-full/);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(card).toBeFocused();
});

test("every visible category has work and filters update the player", async ({
  page,
}) => {
  const gallery = page.locator("#animation-showroom");
  const thumbs = gallery.locator(".animation-showroom__thumb");
  await expect(thumbs).toHaveCount(7);
  for (const filter of await gallery.locator(".filter").all()) {
    await filter.click();
    await expect(thumbs.first()).toBeVisible();
  }
  await gallery.getByRole("button", { name: "Meta", exact: true }).click();
  await expect(thumbs).toHaveCount(2);
  await gallery.getByRole("button", { name: "Next animation" }).click();
  await expect(gallery.locator(".animation-showroom__video")).toHaveAttribute(
    "src",
    /meta-02-full/,
  );
});

test("all published videos start playback", async ({ page }) => {
  const gallery = page.locator("#animation-showroom");
  const video = gallery.locator(".animation-showroom__video");
  await expect(gallery).toBeVisible();
  for (const thumb of await gallery
    .locator(".animation-showroom__thumb")
    .all()) {
    await thumb.click();
    await gallery.locator(".player-play").click();
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime))
      .toBeGreaterThan(0);
  }
});

test("an HTML response for a video can be retried", async ({ page }) => {
  await page.route("**/events-01-full.mp4", (route) =>
    route.fulfill({
      status: 200,
      contentType: "text/html",
      body: "<html></html>",
    }),
  );
  const gallery = page.locator("#animation-showroom");
  await gallery.locator(".player-play").click();
  await expect(gallery.getByRole("alert")).toBeVisible();
  await page.unroute("**/events-01-full.mp4");
  await gallery.getByRole("button", { name: "Try again" }).click();
  await expect
    .poll(() =>
      gallery
        .locator(".animation-showroom__video")
        .evaluate((v: HTMLVideoElement) => v.currentTime),
    )
    .toBeGreaterThan(0);
});

test("visible previews resume after closing a work", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const card = page.locator(".selected-work-card button").first();
  await card.scrollIntoViewIfNeeded();
  const preview = card.locator("video");
  await expect(preview).toHaveJSProperty("paused", false);
  await card.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(preview).toHaveJSProperty("paused", true);
  await page.keyboard.press("Escape");
  await expect(preview).toHaveJSProperty("paused", false);
});

test("reduced motion keeps the scarab static", async ({ page }) => {
  expect(
    await page.evaluate(
      () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
  ).toBe(true);
  const stage = page.locator(".scarab-player");
  await stage.scrollIntoViewIfNeeded();
  await expect(stage.locator("img")).toBeVisible();
  await expect(stage.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".selected-work-card video[src]")).toHaveCount(0);
});

test("Russian About headings fit inside their panels", async ({ page }) => {
  await page.getByRole("button", { name: "RU", exact: true }).click();
  await page.locator("header a[href$='about']").click();
  await expect(page.locator(".competencies-panel h2")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 851, 900, 960, 1024, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    const overflowing = await page
      .locator(".panel-heading h2")
      .evaluateAll((headings) =>
        headings
          .filter((heading) => {
            const range = document.createRange();
            range.selectNodeContents(heading);
            return (
              range.getBoundingClientRect().right >
              heading.closest(".panel")!.getBoundingClientRect().right
            );
          })
          .map((heading) => heading.textContent),
      );
    expect(overflowing, String(width)).toEqual([]);
  }
});
