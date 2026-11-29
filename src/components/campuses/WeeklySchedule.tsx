"use client";
import { CalendarDays, Star } from "lucide-react";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import { EmptyState } from "@/components/editorial/EmptyState";
import type { Campus } from "@/services/campuses/campus.types";
import {
  campusContact,
  getWeeklyGatherings,
  publicAddress,
  weekdayNames,
  weekdayShort,
} from "@/services/campuses/campus.service";
export function WeeklySchedule({
  campus,
  compact = false,
}: {
  campus: Campus;
  compact?: boolean;
}) {
  const rows = getWeeklyGatherings(campus.id);
  return (
    <div className={"campus-weekly" + (compact ? " is-compact" : "")}>
      {rows.length ? (
        rows.map((item) => (
          <DetailDialog
            key={item.id}
            className={
              "schedule-row" +
              (item.type === "special_service" ? " is-special" : "")
            }
            title={item.title}
            eyebrow={campus.name}
            description={
              item.type === "special_service"
                ? "Culto especial"
                : "Programação semanal"
            }
            details={[
              weekdayNames[item.weekday] + " · " + item.times.join(" e "),
              campus.city ?? campus.region,
              publicAddress(campus) ??
                "Endereço em confirmação. Consulte a unidade.",
              "Horário local · " + campus.timezone,
            ]}
            action={
              campusContact(campus)
                ? { href: campusContact(campus)!, label: "Fale com a unidade" }
                : undefined
            }
          >
            {item.type === "special_service" ? (
              <Star aria-hidden="true" size={21} />
            ) : (
              <CalendarDays aria-hidden="true" size={21} />
            )}
            <span className="schedule-day">
              {compact
                ? weekdayShort[item.weekday]
                : weekdayNames[item.weekday]}
              <strong>{item.times.join(" e ")}</strong>
            </span>
            <span className="schedule-description">{item.title}</span>
            <span aria-hidden="true">→</span>
          </DetailDialog>
        ))
      ) : (
        <EmptyState
          title="Programação em atualização."
          message="Os horários desta unidade serão divulgados aqui."
          href={campusContact(campus)}
        />
      )}
    </div>
  );
}
