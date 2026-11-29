"use client";
import { useEffect, useState } from "react";
const key = "united-reduced-motion";
const event = "united-motion-change";
export function useMotionPreference() {
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const system = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      let preference: string | null = null;
      try {
        preference = localStorage.getItem(key);
      } catch {
        /* Storage may be disabled. */
      }
      const value =
        preference === null ? system.matches : preference === "true";
      setReduced(value);
      document
        .querySelector(".public-site")
        ?.setAttribute("data-reduced-motion", String(value));
    };
    update();
    system.addEventListener("change", update);
    window.addEventListener(event, update);
    window.addEventListener("storage", update);
    return () => {
      system.removeEventListener("change", update);
      window.removeEventListener(event, update);
      window.removeEventListener("storage", update);
    };
  }, []);
  const toggle = () => {
    try {
      localStorage.setItem(key, String(!reduced));
    } catch {
      /* Keep the session preference usable. */
    }
    setReduced(!reduced);
    document
      .querySelector(".public-site")
      ?.setAttribute("data-reduced-motion", String(!reduced));
    window.dispatchEvent(new Event(event));
  };
  return { reduced, toggle };
}
