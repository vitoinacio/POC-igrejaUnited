const fs = require("node:fs/promises");
const path = require("node:path");
const { createRequire } = require("node:module");
const { chromium } = createRequire(
  path.resolve(__dirname, "../../tmp/editorial-tools/qa.cjs"),
)("playwright");
const selectors = [
  ".nav",
  ".mark",
  ".header-cta",
  ".px-hero",
  ".px-hero-copy",
  ".px-hero h1",
  ".px-hero-copy>p:not(.px-eyebrow)",
  ".px-actions",
  ".px-explore",
  ".px-worship",
  ".px-glass",
  ".px-story",
  ".px-story-art",
  ".px-main-photo",
  ".px-inset",
  ".px-rio",
  ".px-story-copy",
  ".px-story h2",
  ".px-story-copy>p:not(.px-eyebrow)",
  ".px-journey",
  ".px-journey-heading",
  ".px-journey-cards",
  ".px-card-0",
  ".px-card-1",
  ".px-card-2",
  ".px-card-0 h3",
  ".px-card-1 h3",
  ".px-agenda",
  ".px-agenda-heading",
  ".px-agenda-photo",
  ".px-event-list",
  ".rowlink",
  ".px-units",
  ".px-unit-heading",
  ".px-feature",
  ".px-unit-list",
  ".px-closing",
  ".px-closing-copy",
  ".footer",
  ".footer .shell",
];
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    const report = [];
    for (const [width, height] of [
      [1440, 900],
      [390, 844],
      [320, 720],
      [768, 1024],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto("http://127.0.0.1:3002/", { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1250);
      report.push(
        await page.evaluate(
          ({ width, height, selectors }) => ({
            viewport: { width, height, dpr: devicePixelRatio },
            documentHeight: document.documentElement.scrollHeight,
            elements: Object.fromEntries(
              selectors.map((selector) => {
                const element = document.querySelector(selector),
                  box = element.getBoundingClientRect(),
                  style = getComputedStyle(element);
                return [
                  selector,
                  {
                    x: box.x,
                    y: box.y,
                    w: box.width,
                    h: box.height,
                    font: style.fontFamily,
                    size: style.fontSize,
                    weight: style.fontWeight,
                    lineHeight: style.lineHeight,
                    tracking: style.letterSpacing,
                    transform: style.transform,
                    visible: box.width > 0 && box.height > 0,
                  },
                ];
              }),
            ),
          }),
          { width, height, selectors },
        ),
      );
    }
    await fs.writeFile(
      path.join(__dirname, "geometry-detail.json"),
      JSON.stringify(report, null, 2),
    );
    console.log("Four detailed geometry checkpoints recorded.");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
