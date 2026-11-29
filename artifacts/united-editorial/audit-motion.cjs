const fs = require("node:fs/promises");
const path = require("node:path");
const clamp = (value) => Math.max(0, Math.min(1, value));
const smooth = (value) => value * value * (3 - 2 * value);
function cue(value) {
  const points = [
    [0, 0],
    [0.22, 0.18],
    [0.68, 0.92],
    [1, 1],
  ];
  for (let i = 1; i < points.length; i++) {
    if (value <= points[i][0]) {
      const [x, y] = points[i - 1],
        [nextX, nextY] = points[i];
      return y + (nextY - y) * smooth(clamp((value - x) / (nextX - x)));
    }
  }
  return 1;
}
(async () => {
  const result = JSON.parse(
    await fs.readFile(path.join(__dirname, "validation.json"), "utf8"),
  );
  const audit = [];
  for (const name of ["desktop", "mobile"]) {
    const baseline = result.viewports.find(
      (viewport) => viewport.name === name,
    );
    const amplitude = name === "mobile" ? 0.63 : 1;
    // The controller intentionally uses integer offsetHeight, not the fractional visual box.
    const heroOffsetHeight = Math.round(baseline.boxes[".px-hero"].h);
    for (const sample of result.motion[name]) {
      const p = clamp(sample.scrollY / (heroOffsetHeight * 0.78)),
        lift = cue(p);
      const expected = {
        "hero-y": p * 24 * amplitude,
        "hero-scale": 1.015 + p * 0.063,
        "copy-y": p * 9 * amplitude,
        "frame-x": -lift * 9 * amplitude,
        "frame-y": lift * 48 * amplitude,
        "frame-rot": -lift * 2.2,
        "hand-x": lift * 6 * amplitude,
        "hand-y": (1 - lift) * 17 * amplitude,
        "hand-rot": (1 - lift) * 10,
        "hand-scale": 0.98 + lift * 0.045,
        draw: Math.max(0, 0.16 - p * 0.9),
      };
      const errors = Object.fromEntries(
        Object.entries(expected).map(([key, value]) => [
          key,
          Math.abs(value - parseFloat(sample.variables[key])),
        ]),
      );
      const maxError = Math.max(...Object.values(errors));
      audit.push({
        viewport: name,
        scrollY: sample.scrollY,
        heroOffsetHeight,
        pExpected: p,
        liftExpected: lift,
        maxError,
        pass: maxError < 0.0001,
        errors,
      });
    }
  }
  await fs.writeFile(
    path.join(__dirname, "motion-formula.json"),
    JSON.stringify(audit, null, 2),
  );
  await fs.writeFile(
    path.join(__dirname, "motion-trace.json"),
    JSON.stringify(result.motion, null, 2),
  );
  await fs.writeFile(
    path.join(__dirname, "geometry.json"),
    JSON.stringify(result.viewports, null, 2),
  );
  console.log({
    samples: audit.length,
    failed: audit.filter((sample) => !sample.pass).length,
    maxError: Math.max(...audit.map((sample) => sample.maxError)),
  });
  if (audit.some((sample) => !sample.pass)) process.exitCode = 1;
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
