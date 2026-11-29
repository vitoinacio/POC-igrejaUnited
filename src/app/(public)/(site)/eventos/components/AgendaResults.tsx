"use client";
import { useEffect, useRef, useState } from "react";
import { useCampus } from "@/components/campuses/campus-context";
import { WeeklySchedule } from "@/components/campuses/WeeklySchedule";
import { SeriesCarousel } from "@/components/campuses/SeriesCarousel";
import { EmptyState } from "@/components/editorial/EmptyState";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import {
  campusContact,
  formatCampusDate,
  getCampusEvents,
} from "@/services/campuses/campus.service";
const filters = [
  { id: "todos", label: "Todos" },
  { id: "weekly", label: "Semanais" },
  { id: "special_service", label: "Cultos especiais" },
  { id: "event", label: "Eventos" },
  { id: "series", label: "Séries" },
] as const;
export function AgendaResults({
  initialType = "todos",
}: {
  initialType?: string;
}) {
  const { campus } = useCampus();
  const [type, setType] = useState(
    filters.some((f) => f.id === initialType) ? initialType : "todos",
  );
  const previous = useRef(campus.id);
  useEffect(() => {
    if (previous.current !== campus.id) {
      previous.current = campus.id;
      setType("todos");
    }
  }, [campus.id]);
  useEffect(() => {
    const pop = () => {
      const value = new URLSearchParams(location.search).get("tipo");
      setType(filters.some((filter) => filter.id === value) ? value! : "todos");
    };
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  const events = getCampusEvents(campus).filter(
    (event) =>
      type === "todos" ||
      (type === "event" && event.type === "event") ||
      (type === "special_service" && event.type === "special_service"),
  );
  const select = (value: string) => {
    setType(value);
    const url = new URL(location.href);
    if (value === "todos") url.searchParams.delete("tipo");
    else url.searchParams.set("tipo", value);
    history.replaceState(history.state, "", url);
  };
  return (
    <div id="agenda-local" className="agenda-results">
      <p className="px-eyebrow">
        {type === "weekly" ? "PROGRAMAÇÃO SEMANAL" : "PRÓXIMOS ENCONTROS"} ·{" "}
        {campus.shortName}
      </p>
      <div className="filter-chips" role="group" aria-label="Filtrar agenda">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter.id}
            aria-pressed={type === filter.id}
            onClick={() => select(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <div
        key={campus.id + "-" + type}
        className="campus-panel"
        aria-live="polite"
      >
        {type === "weekly" ? (
          <WeeklySchedule campus={campus} />
        ) : type === "series" ? (
          <SeriesCarousel campus={campus} />
        ) : (
          <>
            {type === "todos" && (
              <div className="agenda-weekly-mobile">
                <h3>Programação semanal</h3>
                <WeeklySchedule campus={campus} />
              </div>
            )}
            {events.length ? (
              <div className="agenda-event-list">
                {events.map((event) => (
                  <DetailDialog
                    key={event.id}
                    className={
                      "agenda-event-row" +
                      (event.type === "special_service" ? " is-special" : "")
                    }
                    title={event.title}
                    eyebrow={campus.name}
                    description={event.description}
                    details={[
                      formatCampusDate(event.start!, campus),
                      "Horário local: " + campus.timezone,
                    ]}
                  >
                    <span>{formatCampusDate(event.start!, campus)}</span>
                    <span>
                      <span role="heading" aria-level={3}>
                        {event.title}
                      </span>
                      <small>{event.description}</small>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </DetailDialog>
                ))}
              </div>
            ) : (
              <EmptyState
                title={
                  type === "special_service"
                    ? "Não há cultos especiais publicados para esta unidade."
                    : "Ainda não há eventos publicados para esta unidade."
                }
                message="Consulte a equipe local para confirmar os próximos encontros."
                href={campusContact(campus)}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}
