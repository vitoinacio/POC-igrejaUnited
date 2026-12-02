"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useMotionPreference } from "@/hooks/use-motion-preference";

export function AuthMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const entered = useRef(false);
  const previousPath = useRef("");
  const animations = useRef<Animation[]>([]);
  const pathname = usePathname();
  const { reduced } = useMotionPreference();

  useEffect(() => {
    if (reduced) {
      animations.current.forEach((animation) => animation.finish());
      return;
    }
    const reveal = (
      selector: string,
      duration: number,
      distance = 0,
      delay = 0,
    ) => {
      const element = root.current?.querySelector(selector);
      if (!element) return;
      animations.current.push(
        element.animate(
          [
            { opacity: 0, transform: `translateY(${distance}px)` },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration,
            delay,
            easing: "cubic-bezier(.22,1,.36,1)",
            fill: "backwards",
          },
        ),
      );
    };
    if (!entered.current) {
      reveal("[data-auth-photo]", 420);
      reveal("[data-auth-headline]", 450, 8);
      reveal("[data-auth-verse]", 450, 8, 50);
      entered.current = true;
    }
    if (previousPath.current !== pathname) {
      reveal("[data-auth-form]", previousPath.current ? 200 : 300, 6);
      previousPath.current = pathname;
    }
  }, [pathname, reduced]);

  useEffect(
    () => () => animations.current.forEach((animation) => animation.cancel()),
    [],
  );

  return (
    <div
      ref={root}
      data-auth-shell
      data-reduced-motion={reduced}
      className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-editorial-paper font-functional text-editorial-deep [html:has(&[data-reduced-motion=true])]:scroll-auto [&[data-reduced-motion=true]_*]:transition-none [&[data-reduced-motion=true]_*]:animate-none"
    >
      <a
        href="#united-team-form"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-full bg-editorial-deep px-5 py-3 text-sm text-editorial-light outline-none focus:translate-y-0 focus:ring-2 focus:ring-editorial-gold"
      >
        Pular para o formulário
      </a>
      {children}
    </div>
  );
}
