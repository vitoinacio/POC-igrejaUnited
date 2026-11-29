const path = require("node:path");
const fs = require("node:fs/promises");
const { createRequire } = require("node:module");
const { chromium } = createRequire(
  path.resolve(__dirname, "../../tmp/editorial-tools/qa.cjs"),
)("playwright");
const base = "http://127.0.0.1:3002";
(async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const report = { checks: [], overflow: [], errors: [] };
  page.on("pageerror", (error) => report.errors.push(error.message));
  try {
    for (const width of [320, 390, 741]) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of [
        "/",
        "/sobre-nos",
        "/unidades",
        "/ugroups",
        "/escolas",
        "/voluntariado",
        "/eventos",
      ]) {
        await page.goto(base + route, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(route === "/" ? 1250 : 150);
        const state = await page.evaluate(() => ({
          width: document.documentElement.scrollWidth,
          h1: document.querySelectorAll("h1").length,
          overflow: [
            ...document.querySelectorAll(
              "main h1,main h2,main h3,main p,main button,main a",
            ),
          ]
            .filter(
              (el) =>
                el.clientWidth > 2 &&
                (() => {
                  const range = document.createRange();
                  range.selectNodeContents(el);
                  const text = range.getBoundingClientRect(),
                    box = el.getBoundingClientRect();
                  return (
                    text.width > 0 &&
                    (text.right > box.right + 2 || text.left < box.left - 2)
                  );
                })() &&
                getComputedStyle(el).display !== "inline",
            )
            .map((el) => ({
              tag: el.tagName,
              text: el.textContent.slice(0, 80),
              width: el.clientWidth,
              scroll: el.scrollWidth,
            })),
        }));
        report.checks.push({
          route,
          width,
          pass:
            state.width === width &&
            state.h1 === 1 &&
            state.overflow.length === 0,
        });
        report.overflow.push(
          ...state.overflow.map((item) => ({ route, width, ...item })),
        );
        if (width === 390 && route !== "/")
          await page.screenshot({
            path: path.join(__dirname, route.slice(1) + "-mobile.png"),
            fullPage: true,
          });
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(base);
    await page.locator(".participation-trigger").focus();
    await page.keyboard.press("Enter");
    await page.locator(".editorial-popover").waitFor();
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    report.checks.push({
      label: "Desktop keyboard open/Escape/focus",
      pass: await page
        .locator(".participation-trigger")
        .evaluate((el) => el === document.activeElement),
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Abrir menu" }).focus();
    await page.keyboard.press("Enter");
    await page.getByRole("navigation", { name: "Navegação mobile" }).waitFor();
    await page.keyboard.press("Escape");
    await page.waitForTimeout(250);
    report.checks.push({
      label: "Mobile keyboard open/Escape/focus",
      pass: await page
        .getByRole("button", { name: "Abrir menu" })
        .evaluate((el) => el === document.activeElement),
    });
    await page.goto(base + "/escolas");
    await page
      .getByText("Como faço para me inscrever?", { exact: true })
      .click();
    report.checks.push({
      label: "FAQ opens",
      pass: await page
        .locator("details")
        .last()
        .evaluate((el) => el.open),
    });
    for (const route of ["/login", "/dashboard"]) {
      const response = await page.goto(base + route);
      report.checks.push({ label: route + " preserved", pass: response.ok() });
    }
    await fs.writeFile(
      path.join(__dirname, "accessibility.json"),
      JSON.stringify(report, null, 2),
    );
    console.log(JSON.stringify(report, null, 2));
    if (report.errors.length || report.checks.some((check) => !check.pass))
      process.exitCode = 1;
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
