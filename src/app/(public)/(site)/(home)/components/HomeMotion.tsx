"use client";
import { useEffect } from "react";
import { useMotionPreference } from "@/components/editorial/use-motion-preference";
import { startHomeMotion } from "../utils/home-motion";
export function HomeMotion() {
  const { reduced } = useMotionPreference();
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".px-home");
    if (root) return startHomeMotion(root, reduced);
  }, [reduced]);
  return <div className="px-progress" aria-hidden="true" />;
}
