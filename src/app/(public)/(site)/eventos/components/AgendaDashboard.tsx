"use client";
import { agendaStyles } from "../styles/agenda.styles";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { CalendarDays, Layers } from "lucide-react";
import {
  CampusSelector,
  CampusFeature,
  WeeklySchedule,
  SeriesCarousel,
  useCampus,
} from "@/shared/campuses";

import { AgendaResults } from "./AgendaResults";
export function AgendaDashboard({ initialType }: { initialType?: string }) {
  const { campus } = useCampus();
  return (
    <section
      className={cn("ed-band agenda-dashboard", agendaStyles.agendaDashboard)}
    >
      <SectionTransition />
      <CampusSelector />
      <div
        key={campus.id}
        className={cn(
          "agenda-campus-panel campus-panel",
          agendaStyles.agendaCampusPanel,
          campusesStyles.campusPanel,
        )}
        aria-label={"Programação de " + campus.shortName}
      >
        <CampusFeature agenda />
        <div
          className={cn(
            "agenda-weekly-desktop",
            agendaStyles.agendaWeeklyDesktop,
          )}
        >
          <p className="px-eyebrow">PROGRAMAÇÃO · {campus.shortName}</p>
          <WeeklySchedule campus={campus} />
          <p className="ed-data-note">
            Horários locais. Confirme antes de visitar.
          </p>
        </div>
        <SeriesCarousel campus={campus} />
      </div>
      <div className={cn("agenda-next", agendaStyles.agendaNext)}>
        <aside>
          <article>
            <CalendarDays size={32} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h2>
                <em>
                  Agenda própria
                  <br />
                  por campus.
                </em>
              </h2>
              <p>Cada unidade tem seus próprios horários e encontros.</p>
            </div>
          </article>
          <article>
            <Layers size={32} strokeWidth={1.5} aria-hidden="true" />
            <div>
              <h2>
                <em>
                  Séries de
                  <br />
                  cada campus.
                </em>
              </h2>
              <p>As séries são publicadas e consultadas em cada unidade.</p>
            </div>
          </article>
        </aside>
        <AgendaResults initialType={initialType} />
      </div>
    </section>
  );
}
