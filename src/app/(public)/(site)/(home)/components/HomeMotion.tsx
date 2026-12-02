"use client";
import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { useMotionPreference } from "@/hooks/use-motion-preference";
import { startHomeMotion } from "../utils/home-motion";
export function HomeMotion() {
  const { reduced } = useMotionPreference();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".px-home");
    if (root) return startHomeMotion(root, reduced);
  }, [reduced]);
  return (
    <div
      className={cn("px-progress", homeStyles.pxProgress)}
      aria-hidden="true"
    />
  );
}
