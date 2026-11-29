"use client";
import type { ReactNode } from "react";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import type { Campus } from "@/services/campuses/campus.types";
import {
  campusContact,
  campusHref,
  getWeeklyGatherings,
  publicAddress,
  weekdayNames,
} from "@/services/campuses/campus.service";
export function CampusDetails({
  campus,
  children,
  className,
}: {
  campus: Campus;
  children: ReactNode;
  className?: string;
}) {
  const contact = campusContact(campus);
  const address = publicAddress(campus);
  const schedules = getWeeklyGatherings(campus.id);
  const details = [
    address ?? "Endereço em confirmação. Consulte a equipe local.",
    ...schedules.map(
      (item) => weekdayNames[item.weekday] + " · " + item.times.join(" e "),
    ),
    ...(schedules.length
      ? ["Horários locais. Confirme a programação antes da visita."]
      : ["A programação desta unidade ainda não foi publicada."]),
  ];
  const actions = [
    { href: campusHref("/eventos", campus), label: "Ver agenda" },
    { href: campusHref("/ugroups", campus), label: "Ver UGroups" },
    { href: campusHref("/escolas#turmas", campus), label: "Ver escolas" },
    ...(contact
      ? [{ href: contact, label: "Instagram da unidade", external: true }]
      : []),
    ...(address
      ? [
          {
            href:
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(address),
            label: "Como chegar",
            external: true,
          },
        ]
      : []),
  ];
  return (
    <DetailDialog
      className={className}
      title={campus.name}
      description={campus.city ?? campus.region}
      eyebrow="CONHEÇA A UNIDADE"
      details={details}
      image={{ src: campus.photo, alt: campus.photoAlt }}
      actions={actions}
    >
      {children}
    </DetailDialog>
  );
}
