"use client";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { CalendarDays, Layers } from "lucide-react";
import { CampusSelector } from "@/components/campuses/CampusSelector";
import { CampusFeature } from "@/components/campuses/CampusFeature";
import { WeeklySchedule } from "@/components/campuses/WeeklySchedule";
import { SeriesCarousel } from "@/components/campuses/SeriesCarousel";
import { useCampus } from "@/components/campuses/campus-context";
import { AgendaResults } from "./AgendaResults";
export function AgendaDashboard({ initialType }: { initialType?: string }) {
  const { campus } = useCampus();
  return (
    <section className="ed-band agenda-dashboard">
      <SectionTransition />
      <CampusSelector />
      <div
        key={campus.id}
        className="agenda-campus-panel campus-panel"
        aria-label={"Programação de " + campus.shortName}
      >
        <CampusFeature agenda />
        <div className="agenda-weekly-desktop">
          <p className="px-eyebrow">PROGRAMAÇÃO · {campus.shortName}</p>
          <WeeklySchedule campus={campus} />
          <p className="ed-data-note">
            Horários locais. Confirme antes de visitar.
          </p>
        </div>
        <SeriesCarousel campus={campus} />
      </div>
      <div className="agenda-next">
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
