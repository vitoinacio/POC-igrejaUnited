const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (value: number) => value * value * (3 - 2 * value);
function cue(value: number, points: readonly (readonly [number, number])[]) {
  for (let i = 1; i < points.length; i++) {
    if (value <= points[i][0]) {
      const [x, y] = points[i - 1],
        [nextX, nextY] = points[i];
      return y + (nextY - y) * smooth(clamp((value - x) / (nextX - x)));
    }
  }
  return points[points.length - 1][1];
}
export function startHomeMotion(root: HTMLElement, reduced: boolean) {
  const hero = root.querySelector<HTMLElement>(".px-hero")!;
  const sections = [
    ".px-story",
    ".px-journey",
    ".px-agenda",
    ".px-units",
    ".px-closing",
  ].map((selector) => root.querySelector<HTMLElement>(selector)!);
  const cards = [...root.querySelectorAll<HTMLElement>(".px-card")];
  const depths = [...root.querySelectorAll<HTMLElement>(".px-depth")];
  const orbit = root.querySelector<SVGPathElement>(".px-orbit-path")!;
  const point = root.querySelector<SVGCircleElement>(".px-orbit-point")!;
  const closingOrbit = root.querySelector<HTMLElement>(".px-closing-orbit")!;
  let metrics: { top: number; height: number }[] = [];
  let heroHeight = 0,
    viewport = 0,
    amplitude = 1,
    documentHeight = 1;
  let visualY = window.scrollY,
    frame = 0,
    lastTime = 0,
    disposed = false;
  const set = (element: HTMLElement, name: string, value: number, unit = "") =>
    element.style.setProperty("--" + name, value.toFixed(5) + unit);
  function measure() {
    heroHeight = hero.offsetHeight;
    root.style.setProperty("--measured-hero-h", heroHeight + "px");
    viewport = window.innerHeight;
    amplitude = window.innerWidth <= 740 ? 0.63 : 1;
    documentHeight = Math.max(
      1,
      document.documentElement.scrollHeight - viewport,
    );
    metrics = sections.map((section) => ({
      top: section.getBoundingClientRect().top + window.scrollY,
      height: section.offsetHeight,
    }));
  }
  function draw() {
    set(root, "progress", clamp(window.scrollY / documentHeight));
    const p = clamp(visualY / (heroHeight * 0.78));
    const lift = cue(p, [
      [0, 0],
      [0.22, 0.18],
      [0.68, 0.92],
      [1, 1],
    ]);
    const local = metrics.map(({ top, height }) =>
      clamp(
        (visualY + viewport * 0.82 - top) / (viewport * 0.82 + height * 0.65),
      ),
    );
    const drift = (t: number, max: number) =>
      reduced ? 0 : Math.sin(t * Math.PI * 2) * max * amplitude;
    const moving = reduced ? 0 : 1;
    const values: Record<string, [number, string?]> = {
      "hero-y": [p * 24 * amplitude * moving, "px"],
      "hero-scale": [reduced ? 1 : 1.015 + p * 0.063],
      "copy-y": [p * 9 * amplitude * moving, "px"],
      "light-x": [reduced ? 0 : -12 + p * 100 * amplitude, "px"],
      "light-opacity": [reduced ? 0.3 : 0.3 + lift * 0.33],
      "orbit-y": [-p * 12 * moving, "px"],
      draw: [reduced ? 0 : Math.max(0, 0.16 - p * 0.9)],
      "frame-y": [lift * 48 * amplitude * moving, "px"],
      "frame-x": [-lift * 9 * amplitude * moving, "px"],
      "frame-rot": [-lift * 2.2 * moving, "deg"],
      "frame-zoom": [reduced ? 1 : 1.05 + lift * 0.08],
      "bg-y": [lift * 9 * moving, "px"],
      "hand-x": [lift * 6 * amplitude * moving, "px"],
      "hand-y": [(1 - lift) * 17 * amplitude * moving, "px"],
      "hand-rot": [(1 - lift) * 10 * moving, "deg"],
      "hand-scale": [reduced ? 1 : 0.98 + lift * 0.045],
      "frame-light": [reduced ? 0.25 : 0.25 + lift * 0.35],
      "glass-x": [lift * 15 * amplitude * moving, "px"],
      "glass-y": [-lift * 11 * amplitude * moving, "px"],
    };
    Object.entries(values).forEach(([name, [value, unit]]) =>
      set(root, name, value, unit),
    );
    const coordinates = orbit.getPointAtLength(
      orbit.getTotalLength() * (0.18 + lift * 0.62 * moving),
    );
    point.setAttribute("cx", String(coordinates.x));
    point.setAttribute("cy", String(coordinates.y));
    point.setAttribute("r", String(reduced ? 2.4 : 1.6 + lift * 1.6));
    set(hero, "wave", reduced ? 1 : 1 + 0.18 * Math.sin(p * Math.PI));
    const [s, q, a, u, c] = local;
    set(sections[0], "collage-y", drift(s, 7), "px");
    set(sections[0], "inset-x", drift(s, 9), "px");
    set(sections[0], "inset-y", -smooth(s) * 13 * amplitude * moving, "px");
    set(sections[0], "inset-rot", drift(s, 1.3), "deg");
    set(sections[0], "rio-y", drift(s, 13), "px");
    set(sections[0], "wave", reduced ? 1 : 1 + 0.13 * Math.sin(s * Math.PI));
    cards.forEach((card, index) =>
      set(card, "card-y", drift(q, Math.min(8, 4 + index * 2)), "px"),
    );
    set(sections[1], "wave", reduced ? 1 : 1 + 0.1 * Math.sin(q * Math.PI));
    set(sections[2], "photo-y", drift(a, 5), "px");
    set(sections[3], "wave", reduced ? 1 : 1 + 0.12 * Math.sin(u * Math.PI));
    set(closingOrbit, "draw", reduced ? 0 : 1 - smooth(c));
    const depthMetrics = depths.map((element) => ({
      element,
      rect: element.parentElement!.getBoundingClientRect(),
    }));
    depthMetrics.forEach(({ element, rect }) => {
      if (!reduced && (rect.bottom < -60 || rect.top > viewport + 60)) return;
      const v = clamp((viewport - rect.top) / (viewport + rect.height));
      set(
        element,
        "depth-y",
        drift(v, Math.min(12, rect.height * 0.045)),
        "px",
      );
      set(
        element,
        "depth-zoom",
        reduced ? 1 : 1.045 + 0.02 * Math.sin(v * Math.PI),
      );
    });
  }
  function tick(time: number) {
    if (disposed) return;
    const dt = lastTime ? Math.min(50, time - lastTime) : 16;
    lastTime = time;
    visualY += (window.scrollY - visualY) * (1 - Math.exp(-dt / 68));
    if (Math.abs(window.scrollY - visualY) < 0.2) visualY = window.scrollY;
    draw();
    if (!reduced && Math.abs(window.scrollY - visualY) > 0.2)
      frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      lastTime = 0;
    }
  }
  const schedule = () => {
    if (!frame && !disposed && !document.hidden)
      frame = requestAnimationFrame(tick);
  };
  const resize = () => {
    measure();
    schedule();
  };
  const visibility = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (!document.hidden) {
      visualY = window.scrollY;
      resize();
    }
  };
  document.addEventListener("visibilitychange", visibility);
  measure();
  draw();
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize);
  const observer = new ResizeObserver(resize);
  observer.observe(root);
  document.fonts.ready.then(() => {
    if (!disposed) resize();
  });
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange", visibility);
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", resize);
  };
}
