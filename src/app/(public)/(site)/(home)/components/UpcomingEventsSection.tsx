"use client";
import { homeStyles } from "../styles/home.styles";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import Link from "next/link";
import {
  CampusSelector,
  CampusFeature,
  WeeklySchedule,
  SeriesCarousel,
  useCampus,
} from "@/shared/campuses";

import { campusHref } from "@/shared/campuses/model";
export function UpcomingEventsSection() {
  const { campus } = useCampus();
  return (
    <section
      id="agenda-campus"
      className="px-agenda home-campus-agenda"
      aria-labelledby="agenda-title"
    >
      <div className={cn("home-agenda-heading", homeStyles.homeAgendaHeading)}>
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
          className={cn(
            "home-agenda-grid campus-panel",
            homeStyles.homeAgendaGrid,
            campusesStyles.campusPanel,
          )}
          aria-label={"Agenda de " + campus.shortName}
        >
          <div
            className={cn("home-agenda-feature", homeStyles.homeAgendaFeature)}
          >
            <CampusFeature agenda />
          </div>
          <div
            className={cn(
              "home-agenda-schedule",
              homeStyles.homeAgendaSchedule,
            )}
          >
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
