"use client";

import { useRef, useState, type TouchEvent } from "react";
import { getCampusSeries, type CampusSeries } from "../model";

export function useSeriesNavigation(
  campusId: string,
  items?: readonly CampusSeries[],
) {
  const series = getCampusSeries(campusId, items);
  const [selection, setSelection] = useState({ campusId, id: series[0]?.id });
  const active =
    selection.campusId === campusId
      ? Math.max(
          0,
          series.findIndex((item) => item.id === selection.id),
        )
      : 0;
  const touch = useRef({ x: 0, y: 0 });
  const choose = (index: number) =>
    setSelection({
      campusId,
      id: series[(index + series.length) % series.length]?.id,
    });
  const onTouchStart = (event: TouchEvent) => {
    touch.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };
  const onTouchEnd = (event: TouchEvent) => {
    const dx = event.changedTouches[0].clientX - touch.current.x;
    const dy = event.changedTouches[0].clientY - touch.current.y;
    if (series.length > 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      choose(active + (dx < 0 ? 1 : -1));
    }
  };

  return {
    series,
    active,
    current: series[active],
    choose,
    onTouchStart,
    onTouchEnd,
  };
}
