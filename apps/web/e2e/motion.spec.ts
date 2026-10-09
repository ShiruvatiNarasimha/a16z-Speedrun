import { expect, test, type Page } from "@playwright/test";

const firstRowTime = (page: Page) => page.locator("#hero ol > li").first().locator("span").first().innerText();

async function open(page: Page, width = 1440, height = 900) {
  await page.setViewportSize({ width, height });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
}

/** Scrolls so the S5 track is at the given progress (0–1) through its sticky range. */
async function scrollProblemTo(page: Page, progress: number) {
  await page.evaluate((p) => {
    const track = document.querySelector<HTMLElement>("[data-problem-track]");
    if (!track) throw new Error("no track");
    const top = track.getBoundingClientRect().top + window.scrollY;
    const range = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + p * range, behavior: "instant" });
  }, progress);
  await page.waitForTimeout(400);
}

const opacityOf = (page: Page, text: string) =>
  page.getByText(text, { exact: true }).first().evaluate((el) => Number(getComputedStyle(el.parentElement!).opacity));

test("hero stream adds rows while visible", async ({ page }) => {
  await open(page);
  const before = (await firstRowTime(page)).slice(0, 8);
  await page.waitForTimeout(2600);
  expect((await firstRowTime(page)).slice(0, 8)).not.toBe(before);
  await expect(page.locator("#hero ol > li")).toHaveCount(7);
});

test("hero stream is static under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  const before = await firstRowTime(page);
  await page.waitForTimeout(2600);
  expect(await firstRowTime(page)).toBe(before);
});

test("S5: the step-5 beat swaps the dashboard to '1 customer lost', and step 6 swaps it back", async ({ page }) => {
  await open(page);
  await scrollProblemTo(page, 0.4);
  expect(await opacityOf(page, "1 customer lost")).toBeLessThan(0.1);
  await scrollProblemTo(page, 0.72);
  expect(await opacityOf(page, "1 customer lost")).toBeGreaterThan(0.9);
  expect(await opacityOf(page, "1 new signup")).toBeLessThan(0.1);
  await scrollProblemTo(page, 0.98);
  expect(await opacityOf(page, "1 new signup")).toBeGreaterThan(0.9);
});

test("S7: the sticky panel follows the active step", async ({ page }) => {
  await open(page);
  const step = page.locator("#how li[data-index='3']");
  await step.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2, behavior: "instant" });
  });
  await page.waitForTimeout(700);
  const visible = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("#how .sticky [role='img']")]
      .filter((panel) => Number(getComputedStyle(panel.parentElement!).opacity) > 0.9)
      .map((panel) => panel.getAttribute("aria-label")),
  );
  expect(visible).toHaveLength(1);
  expect(visible[0]).toContain("five agents by eight tasks");
});

test("reduced motion renders S5 as normal stacked content", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  const ratio = await page.evaluate(() => {
    const track = document.querySelector<HTMLElement>("[data-problem-track]");
    return (track?.offsetHeight ?? 0) / window.innerHeight;
  });
  expect(ratio).toBeLessThan(1.2);
  await expect(page.getByText("1 customer lost", { exact: true }).first()).toBeVisible();
});

test("@screenshot reduced-motion full page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page);
  // Let every reveal resolve, then capture the static, stacked page.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: "screenshots/phase-4/reduced-motion-1440.png", fullPage: true });
});
