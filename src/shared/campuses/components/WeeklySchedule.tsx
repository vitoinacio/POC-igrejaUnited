"use client";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import { CalendarDays, Star } from "lucide-react";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import { EmptyState } from "@/components/editorial/EmptyState";
import type { Campus } from "@/shared/campuses/model";
import {
  campusContact,
  getWeeklyGatherings,
  publicAddress,
  weekdayNames,
  weekdayShort,
} from "@/shared/campuses/model";
export function WeeklySchedule({
  campus,
  compact = false,
}: {
  campus: Campus;
  compact?: boolean;
}) {
  const rows = getWeeklyGatherings(campus.id);
  return (
    <div
      className={cn(
        "campus-weekly" + (compact ? " is-compact" : ""),
        campusesStyles.campusWeekly,
        campusesStyles.isCompact,
      )}
    >
      {rows.length ? (
        rows.map((item) => (
          <DetailDialog
            key={item.id}
            className={cn(
              "schedule-row" +
                (item.type === "special_service" ? " is-special" : ""),
              campusesStyles.scheduleRow,
            )}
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
            <span className={cn("schedule-day", campusesStyles.scheduleDay)}>
              {compact
                ? weekdayShort[item.weekday]
                : weekdayNames[item.weekday]}
              <strong>{item.times.join(" e ")}</strong>
            </span>
            <span
              className={cn(
                "schedule-description",
                campusesStyles.scheduleDescription,
              )}
            >
              {item.title}
            </span>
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
