"use client";
import Link from "next/link";
import { CampusSelector } from "@/components/campuses/CampusSelector";
import { CampusFeature } from "@/components/campuses/CampusFeature";
import { WeeklySchedule } from "@/components/campuses/WeeklySchedule";
import { SeriesCarousel } from "@/components/campuses/SeriesCarousel";
import { useCampus } from "@/components/campuses/campus-context";
import { campusHref } from "@/services/campuses/campus.service";
export function UpcomingEventsSection() {
  const { campus } = useCampus();
  return (
    <section
      id="agenda-campus"
      className="px-agenda home-campus-agenda"
      aria-labelledby="agenda-title"
    >
      <div className="home-agenda-heading">
        <p className="px-eyebrow">AGENDA POR CAMPUS</p>
        <h2 id="agenda-title">
          Cada campus,
          <br />
          <em>uma agenda única.</em>
        </h2>
        <p>
          Cultos, séries e encontros que acontecem em cada unidade. Escolha um
          campus e veja a programação.
        </p>
      </div>
      <div className="home-agenda-body">
        <CampusSelector />
        <div
          key={campus.id}
          className="home-agenda-grid campus-panel"
          aria-label={"Agenda de " + campus.shortName}
        >
          <div className="home-agenda-feature">
            <CampusFeature agenda />
          </div>
          <div className="home-agenda-schedule">
            <p className="px-eyebrow">{campus.name}</p>
            <WeeklySchedule campus={campus} compact />
            <Link
              className="px-text-link"
              href={campusHref("/eventos", campus)}
            >
              Ver agenda do campus<span aria-hidden="true">→</span>
            </Link>
          </div>
          <SeriesCarousel campus={campus} />
        </div>
      </div>
    </section>
  );
}
