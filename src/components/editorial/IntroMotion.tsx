"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useMotionPreference } from "@/hooks/use-motion-preference";
export function IntroMotion() {
  const { reduced } = useMotionPreference();
  const pathname = usePathname();
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".ed-page .ed-hero");
    if (!hero) return;
    const progress = document.querySelector<HTMLElement>(".ed-progress");
    let frame = 0,
      previous = 0,
      current = 0,
      target = 0,
      dirty = true;
    const draw = (time: number) => {
      frame = 0;
      if (dirty) {
        const box = hero.getBoundingClientRect();
        target = reduced ? 0 : Math.max(-18, Math.min(18, -box.top * 0.08));
        progress?.style.setProperty(
          "--progress",
          String(
            scrollY /
              Math.max(1, document.documentElement.scrollHeight - innerHeight),
          ),
        );
        dirty = false;
      }
      const dt = previous ? Math.min(64, time - previous) : 16;
      previous = time;
      current = reduced
        ? 0
        : current + (target - current) * (1 - Math.exp(-dt / 84));
      if (Math.abs(target - current) < 0.04) current = target;
      hero.style.setProperty("--intro-photo-y", current.toFixed(3) + "px");
      hero.style.setProperty(
        "--intro-copy-y",
        (current * 0.28).toFixed(3) + "px",
      );
      if (current !== target && !document.hidden)
        frame = requestAnimationFrame(draw);
      else previous = 0;
    };
    const schedule = () => {
      dirty = true;
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
      if (!document.hidden) schedule();
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", visibility);
      hero.style.removeProperty("--intro-photo-y");
      hero.style.removeProperty("--intro-copy-y");
    };
  }, [pathname, reduced]);
  return <div className="ed-progress" aria-hidden="true" />;
}
