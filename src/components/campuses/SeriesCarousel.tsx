"use client";
import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import type { Campus, CampusSeries } from "@/services/campuses/campus.types";
import {
  campusHref,
  getCampusSeries,
} from "@/services/campuses/campus.service";
export function SeriesCarousel({
  campus,
  items,
}: {
  campus: Campus;
  items?: readonly CampusSeries[];
}) {
  const series = useMemo(
    () => getCampusSeries(campus.id, items),
    [campus.id, items],
  );
  const [selection, setSelection] = useState<{ campusId: string; id?: string }>(
    { campusId: campus.id, id: series[0]?.id },
  );
  const active =
    selection.campusId === campus.id
      ? Math.max(
          0,
          series.findIndex((s) => s.id === selection.id),
        )
      : 0;
  const touch = useRef({ x: 0, y: 0 });
  const choose = (index: number) =>
    setSelection({
      campusId: campus.id,
      id: series[(index + series.length) % series.length]?.id,
    });
  if (!series.length)
    return (
      <div className="series-empty">
        <span className="px-eyebrow">SÉRIES DESTE CAMPUS</span>
        <h3>
          Programação de séries
          <br />
          <em>em atualização.</em>
        </h3>
        <p>A programação de séries desta unidade será divulgada em breve.</p>
      </div>
    );
  const current = series[active];
  return (
    <section
      className="campus-series"
      aria-label={"Séries de " + campus.shortName}
      aria-roledescription="carrossel"
    >
      <p className="px-eyebrow">SÉRIES DESTE CAMPUS</p>
      <div
        className="series-stage"
        onTouchStart={(event) => {
          touch.current = {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY,
          };
        }}
        onTouchEnd={(event) => {
          const dx = event.changedTouches[0].clientX - touch.current.x,
            dy = event.changedTouches[0].clientY - touch.current.y;
          if (
            series.length > 1 &&
            Math.abs(dx) > 45 &&
            Math.abs(dx) > Math.abs(dy)
          )
            choose(active + (dx < 0 ? 1 : -1));
        }}
      >
        <DetailDialog
          className="series-card"
          key={current.id}
          title={current.title}
          eyebrow={"SÉRIE · " + campus.shortName}
          description={current.summary}
          image={{ src: current.artwork, alt: current.artworkAlt }}
          action={{
            href: campusHref("/eventos", campus, { tipo: "series" }),
            label: "Ver agenda de " + campus.shortName,
          }}
        >
          <Image
            unoptimized
            src={current.artwork}
            alt={current.artworkAlt}
            fill
            sizes="(max-width:740px) 88vw, 28vw"
          />
          <span className="series-card-copy">
            <small>
              {current.status === "current" ? "SÉRIE ATUAL" : "PRÓXIMA SÉRIE"}
            </small>
            <span className="series-title">{current.title}</span>
          </span>
          <span className="px-round" aria-hidden="true">
            →
          </span>
        </DetailDialog>
        {series.length > 1 && (
          <div className="series-controls">
            <button
              type="button"
              aria-label="Série anterior"
              onClick={() => choose(active - 1)}
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Próxima série"
              onClick={() => choose(active + 1)}
            >
              →
            </button>
          </div>
        )}
      </div>
      {series.length > 1 && (
        <div className="series-dots">
          {series.map((item, index) => (
            <button
              type="button"
              key={item.id}
              aria-label={"Mostrar série " + item.title}
              aria-current={index === active ? "true" : undefined}
              onClick={() => choose(index)}
            >
              <span />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
