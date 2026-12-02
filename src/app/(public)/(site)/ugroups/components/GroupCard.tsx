"use client";
import { ugroupsStyles } from "../styles/ugroups.styles";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import type { Campus, CampusGroup } from "@/shared/campuses/model";
import { campusContact, weekdayNames } from "@/shared/campuses/model";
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
      className={cn("ugroup-card", ugroupsStyles.ugroupCard)}
    >
      <span className={cn("ugroup-photo", ugroupsStyles.ugroupPhoto)}>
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
      <span className={cn("ugroup-card-body", ugroupsStyles.ugroupCardBody)}>
        <small>{group.category}</small>
        <span
          className={cn("ugroup-title", ugroupsStyles.ugroupTitle)}
          role="heading"
          aria-level={3}
        >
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
