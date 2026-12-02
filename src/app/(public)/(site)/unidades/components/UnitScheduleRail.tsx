"use client";
import { unitsStyles } from "../styles/units.styles";
import { cn } from "@/lib/utils";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
export function UnitScheduleRail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();
  const [edges, setEdges] = useState({ start: true, end: false });
  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;
    const measure = () =>
      setEdges({
        start: rail.scrollLeft < 2,
        end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2,
      });
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    measure();
    rail.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      rail.removeEventListener("scroll", measure);
    };
  }, [children]);
  const move = (direction: number) => {
    const rail = ref.current;
    if (rail)
      rail.scrollBy({
        left: direction * rail.clientWidth * 0.75,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  };
  return (
    <div>
      <div
        id={id}
        ref={ref}
        className={cn("unit-schedule-rail", unitsStyles.unitScheduleRail)}
        tabIndex={0}
        role="region"
        aria-label="Horários das unidades; use as setas para navegar"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            move(e.key === "ArrowRight" ? 1 : -1);
          } else if (e.key === "Home" || e.key === "End") {
            e.preventDefault();
            ref.current?.scrollTo({
              left: e.key === "Home" ? 0 : ref.current.scrollWidth,
            });
          }
        }}
      >
        {children}
      </div>
      <div
        className={cn(
          "unit-schedule-controls",
          unitsStyles.unitScheduleControls,
        )}
      >
        <p>Deslize para consultar todas as unidades</p>
        <div>
          <button
            type="button"
            aria-label="Horários anteriores"
            aria-controls={id}
            disabled={edges.start}
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Próximos horários"
            aria-controls={id}
            disabled={edges.end}
            onClick={() => move(1)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
