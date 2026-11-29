"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function useSiteHeaderViewModel() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 35);
    const desktop = window.matchMedia("(min-width: 741px)");
    const closeOnDesktop = () => {
      if (desktop.matches) closeMenu();
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [closeMenu]);

  useEffect(closeMenu, [pathname, closeMenu]);

  return { pathname, open, setOpen, closeMenu, scrolled };
}
