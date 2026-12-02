"use client";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import type { Campus, CampusSeries } from "@/shared/campuses/model";
import { campusHref } from "@/shared/campuses/model";
import { useSeriesNavigation } from "../hooks/use-series-navigation";
export function SeriesCarousel({
  campus,
  items,
}: {
  campus: Campus;
  items?: readonly CampusSeries[];
}) {
  const { series, active, current, choose, onTouchStart, onTouchEnd } =
    useSeriesNavigation(campus.id, items);
  if (!current)
    return (
      <div className={cn("series-empty", campusesStyles.seriesEmpty)}>
        <span className="px-eyebrow">SÉRIES DESTE CAMPUS</span>
        <h3>
          Programação de séries
          <br />
          <em>em atualização.</em>
        </h3>
        <p>A programação de séries desta unidade será divulgada em breve.</p>
      </div>
    );
  return (
    <section
      className={cn("campus-series", campusesStyles.campusSeries)}
      aria-label={"Séries de " + campus.shortName}
      aria-roledescription="carrossel"
    >
      <p className="px-eyebrow">SÉRIES DESTE CAMPUS</p>
      <div
        className={cn("series-stage", campusesStyles.seriesStage)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <DetailDialog
          className={cn("series-card", campusesStyles.seriesCard)}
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
          <span
            className={cn("series-card-copy", campusesStyles.seriesCardCopy)}
          >
            <small>
              {current.status === "current" ? "SÉRIE ATUAL" : "PRÓXIMA SÉRIE"}
            </small>
            <span className={cn("series-title", campusesStyles.seriesTitle)}>
              {current.title}
            </span>
          </span>
          <span className="px-round" aria-hidden="true">
            →
          </span>
        </DetailDialog>
        {series.length > 1 && (
          <div className={cn("series-controls", campusesStyles.seriesControls)}>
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
        <div className={cn("series-dots", campusesStyles.seriesDots)}>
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
