"use client";
import Image from "next/image";
import {
  HeartHandshake,
  Crown,
  Headphones,
  Music2,
  SmilePlus,
  CalendarHeart,
  HandHeart,
  UsersRound,
  ArrowUpRight,
  Coffee,
  Palette,
  Sprout,
  ConciergeBell,
} from "lucide-react";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import { useCampus } from "@/components/campuses/campus-context";
import { campusContact, campusHref } from "@/services/campuses/campus.service";
import { photoStyle } from "@/components/editorial/photo-treatment";
import type { VolunteerTeam } from "../volunteer.types";
const icons = {
  HeartHandshake,
  Crown,
  Headphones,
  Music2,
  SmilePlus,
  CalendarHeart,
  HandHeart,
  UsersRound,
  ArrowUpRight,
  Coffee,
  Palette,
  Sprout,
  ConciergeBell,
};
const photos: Record<string, string> = {
  Ushers: "/images/editorial-official/placeholder.webp",
  Produção: "/images/editorial-official/worship.webp",
  Louvor: "/images/editorial-official/prayer-school.webp",
};
export function VolunteerTeamCard({ team }: { team: VolunteerTeam }) {
  const { campus } = useCampus();
  const contact = campusContact(campus);
  const Icon = icons[team.icon];
  const photo = photos[team.title];
  return (
    <DetailDialog
      className={"volunteer-team" + (photo ? " has-photo" : "")}
      title={team.title}
      description={team.text}
      eyebrow={"SERVIR · " + campus.shortName}
      details={[
        "Procure a liderança responsável na sua unidade.",
        "A disponibilidade e as orientações de participação são locais.",
      ]}
      action={{
        href: contact ?? campusHref("/unidades", campus),
        label: contact ? "Converse com a unidade" : "Conhecer a unidade",
        external: Boolean(contact),
      }}
    >
      {photo && (
        <Image
          unoptimized
          src={photo}
          alt="Fotografia institucional de apoio, sem identificação de equipe local"
          fill
          sizes="(max-width:740px) 88vw, 25vw"
          style={photoStyle(photo)}
        />
      )}
      <span className="volunteer-team-shade" />
      <span className="volunteer-team-copy">
        <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
        <span role="heading" aria-level={3}>
          {team.title}
        </span>
        <span>{team.text}</span>
      </span>
      <span className="px-round" aria-hidden="true">
        →
      </span>
    </DetailDialog>
  );
}
