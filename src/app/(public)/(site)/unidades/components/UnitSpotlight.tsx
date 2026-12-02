"use client";
import { unitsStyles } from "../styles/units.styles";
import { cn } from "@/lib/utils";
import {
  campusPhotoTreatment,
  campusHref,
  getWeeklyGatherings,
  publicAddress,
  weekdayShort,
} from "@/shared/campuses/model";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, UsersRound, MapPin } from "lucide-react";
import { CampusDetails } from "@/shared/campuses";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import type { Campus } from "@/shared/campuses/model";

export function UnitSpotlight({ campus }: { campus: Campus }) {
  const schedules = getWeeklyGatherings(campus.id);
  const photo = campusPhotoTreatment(campus.photo, campus.focalPoint);
  return (
    <section
      className={cn(
        "ed-band ed-teal unit-spotlight" +
          (photo.portrait ? " is-portrait" : " is-wide"),
        unitsStyles.unitSpotlight,
      )}
    >
      <SectionTransition shape="a">
        <div
          className={cn("unit-spotlight-photo", unitsStyles.unitSpotlightPhoto)}
          style={photo.style}
        >
          <Image
            unoptimized
            src={campus.photo}
            alt={campus.photoAlt}
            fill
            sizes="(max-width:740px) 88vw, 50vw"
            style={{ objectPosition: "var(--unit-photo-focal)" }}
          />
        </div>
      </SectionTransition>
      <div className={cn("unit-spotlight-copy", unitsStyles.unitSpotlightCopy)}>
        <p className="px-eyebrow">UNIDADE EM DESTAQUE</p>
        <h2>
          <em>{campus.name}</em>
        </h2>
        <p>{campus.city ?? campus.region}</p>
        <p>Uma comunidade para viver a fé e caminhar junto.</p>
        <CampusDetails campus={campus} className="px-btn px-btn-pale">
          Conheça a unidade<span aria-hidden="true">→</span>
        </CampusDetails>
      </div>
      <div className={cn("unit-spotlight-info", unitsStyles.unitSpotlightInfo)}>
        <div>
          <CalendarDays aria-hidden="true" />
          <p>
            <strong>PROGRAMAÇÃO</strong>
            {schedules.length ? (
              schedules.map((s) => (
                <span key={s.id}>
                  {weekdayShort[s.weekday]} {s.times.join(" e ")}
                </span>
              ))
            ) : (
              <span>Consulte a unidade</span>
            )}
          </p>
        </div>
        <div>
          <UsersRound aria-hidden="true" />
          <p>
            <strong>UGROUPS</strong>
            <Link href={campusHref("/ugroups", campus)}>
              Veja os grupos desta unidade →
            </Link>
          </p>
        </div>
        <div>
          <MapPin aria-hidden="true" />
          <p>
            <strong>LOCALIZAÇÃO</strong>
            <span>{publicAddress(campus) ?? "Endereço em confirmação"}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
