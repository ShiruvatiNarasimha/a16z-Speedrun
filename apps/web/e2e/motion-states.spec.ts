import { test, type Page } from "@playwright/test";

const OUT = "screenshots/phase-4";

async function open(page: Page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
}

async function scrollToCenter(page: Page, selector: string) {
  await page.locator(selector).first().evaluate((el) => {
    const rect = el.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2, behavior: "instant" });
  });
}

test("@screenshot motion states", async ({ page }) => {
  test.setTimeout(120_000);
  await open(page);

  // Hero after a few live rows.
  await page.waitForTimeout(4200);
  await page.screenshot({ path: `${OUT}/hero-live.png` });

  // Funnel tab bars.
  await page.getByRole("tab", { name: "Funnel" }).click();
  await page.waitForTimeout(1200);
  await page.locator("#hero [role='group']").screenshot({ path: `${OUT}/hero-funnel.png` });

  // S5 at the step-5 beat.
  await page.evaluate(() => {
    const track = document.querySelector<HTMLElement>("[data-problem-track]")!;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + 0.72 * (track.offsetHeight - window.innerHeight), behavior: "instant" });
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/problem-beat.png` });

  // S7 sticky story at steps 2 and 5, after their visuals have played.
  for (const index of [1, 4]) {
    await scrollToCenter(page, `#how li[data-index='${index}']`);
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${OUT}/how-step-${index + 1}.png` });
  }

  // Report after switching to Databases.
  await scrollToCenter(page, "#report [role='tablist']");
  await page.getByRole("tab", { name: "Databases" }).click();
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/report-databases.png` });
});
