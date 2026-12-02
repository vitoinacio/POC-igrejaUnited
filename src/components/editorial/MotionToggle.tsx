"use client";
import { useMotionPreference } from "@/hooks/use-motion-preference";
export function MotionToggle() {
  const { reduced, toggle } = useMotionPreference();
  return (
    <button
      type="button"
      aria-pressed={reduced}
      onClick={toggle}
      className="motion-toggle"
    >
      {reduced ? "Ativar movimento" : "Reduzir movimento"}
    </button>
  );
}
