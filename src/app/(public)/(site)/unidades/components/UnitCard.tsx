"use client";
import { unitsStyles } from "../styles/units.styles";
import { cn } from "@/lib/utils";
import {
  campusPhotoTreatment,
  getWeeklyGatherings,
  weekdayShort,
} from "@/shared/campuses/model";
import Image from "next/image";
import { CampusDetails } from "@/shared/campuses";
import type { Campus } from "@/shared/campuses/model";

export function UnitCard({ campus }: { campus: Campus }) {
  const rows = getWeeklyGatherings(campus.id);
  const photo = campusPhotoTreatment(campus.photo, campus.focalPoint);
  return (
    <CampusDetails
      campus={campus}
      className={cn("unit-card", unitsStyles.unitCard)}
    >
      <span
        className={cn(
          "unit-card-photo" + (photo.portrait ? " is-portrait" : ""),
          unitsStyles.unitCardPhoto,
        )}
        style={photo.style}
      >
        <Image
          unoptimized
          src={campus.photo}
          alt={campus.photoAlt}
          fill
          sizes="(max-width:740px) 110px, 20vw"
          style={{ objectPosition: campus.focalPoint }}
        />
      </span>
      <span className={cn("unit-card-info", unitsStyles.unitCardInfo)}>
        <span role="heading" aria-level={3}>
          {campus.name}
        </span>
        <small>{campus.city ?? campus.region}</small>
        {campus.source.status === "pending" && (
          <small>Cadastro em confirmação</small>
        )}
        <span
          className={cn("unit-card-schedule", unitsStyles.unitCardSchedule)}
        >
          {rows.slice(0, 2).map((row) => (
            <span key={row.id}>
              {weekdayShort[row.weekday]}{" "}
              <strong>{row.times.join(" e ")}</strong>
            </span>
          ))}
        </span>
      </span>
      <span className="px-round" aria-hidden="true">
        →
      </span>
    </CampusDetails>
  );
}
