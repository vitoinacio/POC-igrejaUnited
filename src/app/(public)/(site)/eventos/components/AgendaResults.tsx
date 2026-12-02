"use client";
import { agendaStyles } from "../styles/agenda.styles";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import { WeeklySchedule, SeriesCarousel } from "@/shared/campuses";

import { EmptyState } from "@/components/editorial/EmptyState";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import { campusContact, formatCampusDate } from "@/shared/campuses/model";
import { useAgendaFilters } from "../hooks/use-agenda-filters";
export function AgendaResults({
  initialType = "todos",
}: {
  initialType?: string;
}) {
  const { campus, type, filters, events, select } =
    useAgendaFilters(initialType);
  return (
    <div
      id="agenda-local"
      className={cn("agenda-results", agendaStyles.agendaResults)}
    >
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
        className={cn("campus-panel", campusesStyles.campusPanel)}
        aria-live="polite"
      >
        {type === "weekly" ? (
          <WeeklySchedule campus={campus} />
        ) : type === "series" ? (
          <SeriesCarousel campus={campus} />
        ) : (
          <>
            {type === "todos" && (
              <div
                className={cn(
                  "agenda-weekly-mobile",
                  agendaStyles.agendaWeeklyMobile,
                )}
              >
                <h3>Programação semanal</h3>
                <WeeklySchedule campus={campus} />
              </div>
            )}
            {events.length ? (
              <div className="agenda-event-list">
                {events.map((event) => (
                  <DetailDialog
                    key={event.id}
                    className={cn(
                      "agenda-event-row" +
                        (event.type === "special_service" ? " is-special" : ""),
                      agendaStyles.agendaEventRow,
                      campusesStyles.agendaEventRow,
                    )}
                    title={event.title}
                    eyebrow={campus.name}
                    description={event.description}
                    details={[
                      formatCampusDate(event.start, campus),
                      "Horário local: " + campus.timezone,
                    ]}
                  >
                    <span>{formatCampusDate(event.start, campus)}</span>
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
