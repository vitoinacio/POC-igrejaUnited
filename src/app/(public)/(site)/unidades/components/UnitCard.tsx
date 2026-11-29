"use client";
import { campusPhotoTreatment } from "@/components/campuses/campus-photo";
import Image from "next/image";
import { CampusDetails } from "@/components/campuses/CampusDetails";
import type { Campus } from "@/services/campuses/campus.types";
import {
  getWeeklyGatherings,
  weekdayShort,
} from "@/services/campuses/campus.service";
export function UnitCard({ campus }: { campus: Campus }) {
  const rows = getWeeklyGatherings(campus.id);
  const photo = campusPhotoTreatment(campus.photo, campus.focalPoint);
  return (
    <CampusDetails campus={campus} className="unit-card">
      <span
        className={"unit-card-photo" + (photo.portrait ? " is-portrait" : "")}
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
      <span className="unit-card-info">
        <span role="heading" aria-level={3}>
          {campus.name}
        </span>
        <small>{campus.city ?? campus.region}</small>
        {campus.source.status === "pending" && (
          <small>Cadastro em confirmação</small>
        )}
        <span className="unit-card-schedule">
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
