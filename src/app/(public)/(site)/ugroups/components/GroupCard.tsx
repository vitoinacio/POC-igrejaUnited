"use client";
import Image from "next/image";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import type { Campus, CampusGroup } from "@/services/campuses/campus.types";
import {
  campusContact,
  weekdayNames,
} from "@/services/campuses/campus.service";
export function GroupCard({
  group,
  campus,
}: {
  group: CampusGroup;
  campus: Campus;
}) {
  const details = [
    campus.name,
    group.neighborhood,
    group.weekday !== undefined ? weekdayNames[group.weekday] : undefined,
    group.time,
  ].filter((value): value is string => Boolean(value));
  const contact = group.participationLink ?? campusContact(campus);
  return (
    <DetailDialog
      title={group.name}
      eyebrow={"UGROUP · " + campus.shortName}
      description={
        group.description ??
        "Um espaço para compartilhar a vida e crescer na fé."
      }
      details={details}
      action={
        contact
          ? { href: contact, label: "Quero participar", external: true }
          : undefined
      }
      className="ugroup-card"
    >
      <span className="ugroup-photo">
        <Image
          unoptimized
          src={group.photo ?? "/images/editorial-official/ugroups.webp"}
          alt={
            group.photo
              ? "Fotografia autorizada do UGroup"
              : "Arte institucional UGroups"
          }
          fill
          sizes="(max-width:740px) 40vw, 25vw"
        />
      </span>
      <span className="ugroup-card-body">
        <small>{group.category}</small>
        <span className="ugroup-title" role="heading" aria-level={3}>
          {group.name}
        </span>
        {details.map((detail) => (
          <span key={detail}>{detail}</span>
        ))}
      </span>
      <span className="px-round" aria-hidden="true">
        →
      </span>
    </DetailDialog>
  );
}
