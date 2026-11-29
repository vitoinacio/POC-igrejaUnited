const { createRequire } = require("node:module");
const path = require("node:path");
const fs = require("node:fs/promises");
const root = path.resolve(__dirname, "../..");
const qaRequire = createRequire(path.join(root, "tmp/editorial-tools/qa.cjs"));
const { chromium } = qaRequire("playwright");
const sharp = require("sharp");
const pixelmatch = qaRequire("pixelmatch").default;
const base = process.env.QA_URL || "http://localhost:3000";
const results = {
  base,
  checks: [],
  viewports: [],
  motion: {},
  errors: [],
  comparisons: {},
  fonts: {},
};
let browser;
const selectors = [
  ".nav",
  ".px-hero",
  ".px-hero-copy",
  ".px-story",
  ".px-story-copy",
  ".px-story-art",
  ".px-journey",
  ".px-journey-cards",
  ".px-agenda",
  ".px-event-list",
  ".px-units",
  ".px-feature",
  ".px-unit-list",
  ".px-closing",
  ".footer",
];
const assert = (condition, label) => {
  results.checks.push({ label, pass: !!condition });
  if (!condition) console.log("FAIL", label);
};
async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((image) => image.decode().catch(() => {})),
    );
  });
  await page.waitForTimeout(1250);
}
async function geometry(page) {
  return page.evaluate(
    (selectors) => ({
      height: document.documentElement.scrollHeight,
      width: document.documentElement.scrollWidth,
      boxes: Object.fromEntries(
        selectors.map((selector) => {
          const el = document.querySelector(selector);
          if (!el) return [selector, null];
          const box = el.getBoundingClientRect(),
            style = getComputedStyle(el);
          return [
            selector,
            {
              x: box.x,
              y: box.y + scrollY,
              w: box.width,
              h: box.height,
              font: style.fontFamily,
              size: style.fontSize,
              lineHeight: style.lineHeight,
            },
          ];
        }),
      ),
    }),
    selectors,
  );
}
async function compare(name) {
  const reference = await sharp(
    path.join(__dirname, "reference-" + name + ".png"),
  )
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const current = await sharp(path.join(__dirname, name + "-initial.png"))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const width = reference.info.width,
    height = Math.max(reference.info.height, current.info.height);
  const pad = async (result) =>
    sharp(result.data, { raw: result.info })
      .extend({
        top: 0,
        left: 0,
        right: 0,
        bottom: height - result.info.height,
        background: "#0e2b32",
      })
      .raw()
      .toBuffer();
  const a = await pad(reference),
    b = await pad(current),
    diff = Buffer.alloc(width * height * 4);
  const count = pixelmatch(a, b, diff, width, height, {
    threshold: 0.1,
    includeAA: false,
  });
  await sharp(diff, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(path.join(__dirname, name + "-heatmap.png"));
  const overlay = Buffer.alloc(a.length);
  for (let i = 0; i < a.length; i++) overlay[i] = Math.round((a[i] + b[i]) / 2);
  await sharp(overlay, { raw: { width, height, channels: 4 } })
    .png()
    .toFile(path.join(__dirname, name + "-overlay.png"));
  results.comparisons[name] = {
    width,
    height,
    referenceHeight: reference.info.height,
    actualHeight: current.info.height,
    differingPixels: count,
    differencePercent: (100 * count) / (width * height),
    threshold: 0.1,
    includeAA: false,
    heightNormalization: "Bottom padding only; no scaling or excluded regions",
  };
}
(async () => {
  browser = await chromium.launch({ channel: "msedge", headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => results.errors.push(error.message));
  for (const [name, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(base, { waitUntil: "networkidle" });
    // Development chrome is not part of the product. Production has no such portal.
    await page.addStyleTag({
      content: "nextjs-portal{display:none!important}",
    });
    await settle(page);
    const metrics = await geometry(page);
    results.viewports.push({ name, width, viewportHeight: height, ...metrics });
    assert(metrics.width === width, name + " has no horizontal overflow");
    assert(
      Math.abs(metrics.height - (name === "desktop" ? 1838 : 1964)) <=
        (name === "desktop" ? 18.38 : 19.64),
      name + " document height within 1%",
    );
    await page.screenshot({
      path: path.join(__dirname, name + "-initial.png"),
      fullPage: true,
    });
    await page.screenshot({
      path: path.join(__dirname, name + "-viewport.png"),
    });
    const client = await context.newCDPSession(page);
    await client.send("DOM.enable");
    await client.send("CSS.enable");
    const document = await client.send("DOM.getDocument");
    results.fonts[name] = {};
    for (const selector of [
      ".px-title-line>span",
      ".px-hero h1 em",
      ".px-hero-copy>p:not(.px-eyebrow)",
      ".desktop-nav",
      ".footer-meta",
    ]) {
      const { nodeId } = await client.send("DOM.querySelector", {
        nodeId: document.root.nodeId,
        selector,
      });
      results.fonts[name][selector] = nodeId
        ? (await client.send("CSS.getPlatformFontsForNode", { nodeId })).fonts
        : [];
    }
    await client.detach();
    const idleWrites = await page.evaluate(
      () =>
        new Promise((resolve) => {
          let writes = 0;
          const observer = new MutationObserver(
            (records) => (writes += records.length),
          );
          observer.observe(document.querySelector(".px-home"), {
            attributes: true,
            subtree: true,
            attributeFilter: ["style", "cx", "cy", "r"],
          });
          setTimeout(() => {
            observer.disconnect();
            resolve(writes);
          }, 500);
        }),
    );
    assert(idleWrites === 0, name + " animation stops writing while idle");
    const trace = [];
    for (const y of [
      0,
      50,
      100,
      150,
      230,
      300,
      metrics.boxes[".px-hero"].h * 0.78,
      0,
    ]) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
      await page.waitForTimeout(650);
      trace.push(
        await page.evaluate(() => {
          const root = document.querySelector(".px-home"),
            style = getComputedStyle(root);
          const variables = Object.fromEntries(
            [
              "hero-y",
              "hero-scale",
              "copy-y",
              "frame-x",
              "frame-y",
              "frame-rot",
              "hand-x",
              "hand-y",
              "hand-rot",
              "hand-scale",
              "draw",
              "progress",
            ].map((name) => [name, style.getPropertyValue("--" + name)]),
          );
          return {
            scrollY,
            variables,
            frame: getComputedStyle(document.querySelector(".px-worship"))
              .transform,
            hand: getComputedStyle(document.querySelector(".px-hand"))
              .transform,
            bg: getComputedStyle(document.querySelector(".px-frame-bg"))
              .transform,
          };
        }),
      );
      if (y === 230) {
        await page.screenshot({
          path: path.join(__dirname, name + "-scroll-230.png"),
        });
      }
    }
    results.motion[name] = trace;
    assert(
      JSON.stringify(trace[0].variables) ===
        JSON.stringify(trace.at(-1).variables),
      name + " motion restores at scroll 0",
    );
    assert(
      trace[4].hand !== trace[4].frame,
      name + " hand moves independently from frame",
    );
    await compare(name);
  }
  for (const [width, height] of [
    [320, 720],
    [360, 800],
    [375, 812],
    [430, 932],
    [740, 900],
    [741, 900],
    [768, 1024],
    [1000, 900],
    [1001, 900],
    [1024, 768],
    [1280, 800],
    [1600, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(200);
    const metrics = await geometry(page);
    results.viewports.push({ width, viewportHeight: height, ...metrics });
    assert(metrics.width === width, "No overflow at " + width);
    const overlaps = await page.evaluate(() => {
      const brand = document
          .querySelector(".nav .site-brand")
          .getBoundingClientRect(),
        nav = document.querySelector(".desktop-nav").getBoundingClientRect();
      return nav.width > 0 && brand.right > nav.left;
    });
    assert(!overlaps, "Header fits at " + width);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(base);
  await settle(page);
  await page.getByRole("button", { name: "Faça parte", exact: false }).click();
  assert(
    await page.locator(".editorial-popover nav").isVisible(),
    "Desktop dropdown opens",
  );
  await page.keyboard.press("Escape");
  assert(
    (await page
      .getByRole("button", { name: "Faça parte", exact: false })
      .getAttribute("aria-expanded")) === "false",
    "Dropdown closes with Escape",
  );
  await page.getByRole("button", { name: "Faça parte", exact: false }).click();
  await page.locator(".px-hero-copy>p").first().click();
  assert(
    (await page
      .getByRole("button", { name: "Faça parte", exact: false })
      .getAttribute("aria-expanded")) === "false",
    "Dropdown closes outside",
  );
  await page.getByRole("button", { name: "Faça parte", exact: false }).click();
  await page
    .locator(".editorial-popover nav")
    .getByRole("link", { name: "UGroups" })
    .click();
  await page.waitForURL("**/ugroups");
  assert(true, "Dropdown navigates");
  await page.getByLabel("Perfil", { exact: true }).selectOption("Casais");
  await page.getByLabel("Região", { exact: true }).selectOption("Centro");
  assert(
    await page
      .getByText("Nenhum UGroup combina com esses filtros.")
      .isVisible(),
    "UGroups filters use AND and show empty state",
  );
  await page
    .getByRole("button", { name: "Limpar e ver todos os grupos" })
    .click();
  assert(
    (await page.locator(".editorial-item").count()) === 9,
    "UGroups reset restores six groups and three steps",
  );
  await page.getByLabel("Perfil", { exact: true }).selectOption("Jovens");
  await page
    .getByLabel("Região", { exact: true })
    .selectOption("Barra da Tijuca");
  assert(
    (await page.locator("#encontrar .editorial-item").count()) === 1,
    "UGroups combined match",
  );
  await page.getByRole("button", { name: "Conhecer o grupo" }).click();
  assert(await page.getByRole("dialog").isVisible(), "UGroup details");
  await page.keyboard.press("Escape");
  assert(
    await page
      .getByRole("button", { name: "Conhecer o grupo" })
      .evaluate((el) => el === document.activeElement),
    "Dialog restores focus",
  );
  await page.goto(base + "/unidades");
  await page.getByRole("searchbox").fill("andarai");
  assert(
    (await page.locator("#encontrar .editorial-item").count()) === 1,
    "Unit search ignores accents",
  );
  await page.getByRole("searchbox").fill("inexistente");
  assert(
    await page
      .getByText("Nenhuma unidade encontrada", { exact: false })
      .isVisible(),
    "Unit search empty state",
  );
  await page
    .getByRole("button", { name: "Limpar e ver todas as unidades" })
    .click();
  assert(
    (await page.locator("#encontrar .editorial-item").count()) === 5,
    "Unit search clear",
  );
  for (const route of [
    "/",
    "/sobre-nos",
    "/unidades",
    "/ugroups",
    "/escolas",
    "/voluntariado",
    "/eventos",
  ]) {
    const response = await page.goto(base + route, {
      waitUntil: "networkidle",
    });
    await settle(page);
    assert(
      response.status() === 200 && (await page.locator("h1").count()) === 1,
      route + " loads with one H1",
    );
    assert(
      await page
        .locator("img")
        .evaluateAll((images) =>
          images.every((img) => img.complete && img.naturalWidth > 0),
        ),
      route + " images loaded",
    );
    const file = route === "/" ? "home" : route.slice(1);
    if (route !== "/")
      await page.screenshot({
        path: path.join(__dirname, file + "-desktop.png"),
        fullPage: true,
      });
    const trigger = page.locator("button[data-base-ui-dialog-trigger]").first();
    // Base UI exposes aria-haspopup even when the generated data attribute changes.
    const detail = page.locator('main button[aria-haspopup="dialog"]').first();
    if (await detail.count()) {
      await detail.click();
      assert(
        await page.getByRole("dialog").isVisible(),
        route + " detail dialog opens",
      );
      await page.getByRole("button", { name: "Fechar detalhes" }).click();
      await page.getByRole("dialog").waitFor({ state: "hidden" });
      await page.waitForTimeout(200);
      assert(
        await detail.evaluate((el) => el === document.activeElement),
        route + " close restores focus",
      );
    }
  }
  await page.goto(base + "/eventos");
  const calendars = await page
    .locator("a[download]")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  for (const calendar of calendars) {
    const response = await context.request.get(base + calendar);
    assert(
      response.ok() && (await response.text()).includes("BEGIN:VCALENDAR"),
      "Valid calendar " + calendar,
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await settle(page);
  await page.getByRole("button", { name: "Abrir menu" }).click();
  assert(
    await page
      .getByRole("navigation", { name: "Navegação mobile" })
      .isVisible(),
    "Mobile menu opens",
  );
  await page
    .getByRole("navigation", { name: "Navegação mobile" })
    .getByRole("link", { name: "UGroups" })
    .click();
  await page.waitForURL("**/ugroups");
  await page
    .getByRole("navigation", { name: "Navegação mobile" })
    .waitFor({ state: "hidden" });
  assert(
    !(await page
      .getByRole("navigation", { name: "Navegação mobile" })
      .isVisible()),
    "Mobile menu closes on navigation",
  );
  await page.goBack();
  await page.waitForURL(base + "/");
  await page.goForward();
  await page.waitForURL("**/ugroups");
  assert(true, "Browser back and forward");
  await page.goto(base);
  await settle(page);
  await page.getByRole("link", { name: "EXPLORE A UNITED" }).click();
  await page.waitForTimeout(1000);
  assert(
    await page.evaluate(() => scrollY > 300),
    "Explore scrolls to history",
  );
  await page.getByRole("button", { name: "Reduzir movimento" }).click();
  assert(
    (await page
      .getByRole("button", { name: "Ativar movimento" })
      .getAttribute("aria-pressed")) === "true",
    "Motion preference toggle",
  );
  await page.evaluate(() => scrollTo({ top: 230, behavior: "instant" }));
  await page.waitForTimeout(700);
  results.motion.reduced = await page
    .locator(".px-hand")
    .evaluate((el) => getComputedStyle(el).transform);
  assert(
    results.motion.reduced === "matrix(1, 0, 0, 1, 0, 0)",
    "Reduced motion resets hand transform",
  );
  await page.reload();
  await settle(page);
  assert(
    (await page
      .getByRole("button", { name: "Ativar movimento" })
      .getAttribute("aria-pressed")) === "true",
    "Motion preference persists after reload",
  );
  const reducedContext = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  const reducedPage = await reducedContext.newPage();
  await reducedPage.goto(base);
  await settle(reducedPage);
  assert(
    (await reducedPage
      .getByRole("button", { name: "Ativar movimento" })
      .getAttribute("aria-pressed")) === "true",
    "System reduced motion honored",
  );
  await reducedContext.close();
  assert(results.errors.length === 0, "No browser runtime errors");
  await fs.writeFile(
    path.join(__dirname, "validation.json"),
    JSON.stringify(results, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        checks: results.checks.length,
        failed: results.checks.filter((c) => !c.pass),
        errors: results.errors,
        comparisons: results.comparisons,
        viewports: results.viewports.map((v) => ({
          width: v.width,
          viewportHeight: v.viewportHeight,
          documentHeight: v.height,
        })),
      },
      null,
      2,
    ),
  );
  if (results.errors.length || results.checks.some((check) => !check.pass))
    process.exitCode = 1;
  await browser.close();
})().catch(async (error) => {
  results.errors.push(error.stack);
  await fs.writeFile(
    path.join(__dirname, "validation.json"),
    JSON.stringify(results, null, 2),
  );
  console.error(error);
  await browser?.close();
  process.exitCode = 1;
});
