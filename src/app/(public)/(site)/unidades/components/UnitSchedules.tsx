import { unitsStyles } from "../styles/units.styles";
import { cn } from "@/lib/utils";
import { UnitScheduleRail } from "./UnitScheduleRail";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import type { Campus } from "@/shared/campuses/model";
import { getWeeklyGatherings, weekdayNames } from "@/shared/campuses/model";
export function UnitSchedules({ campuses }: { campuses: readonly Campus[] }) {
  const scheduled = campuses.filter(
    (campus) => getWeeklyGatherings(campus.id).length,
  );
  if (!scheduled.length) return null;
  return (
    <section
      className={cn("ed-band unit-schedules", unitsStyles.unitSchedules)}
    >
      <SectionTransition />
      <div>
        <p className="px-eyebrow">HORÁRIOS POR UNIDADE</p>
        <h2>
          Cada unidade tem
          <br />
          <em>sua programação.</em>
        </h2>
        <p>Confirme os horários antes de sua visita.</p>
      </div>
      <UnitScheduleRail>
        {scheduled.map((campus) => (
          <article key={campus.id}>
            <h3>{campus.shortName}</h3>
            {getWeeklyGatherings(campus.id).map((row) => (
              <p key={row.id}>
                {weekdayNames[row.weekday]}
                <strong>{row.times.join(" e ")}</strong>
              </p>
            ))}
          </article>
        ))}
      </UnitScheduleRail>
    </section>
  );
}
