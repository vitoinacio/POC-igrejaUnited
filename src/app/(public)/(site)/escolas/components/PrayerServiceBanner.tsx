"use client";
import { Invitation } from "@/components/editorial/Invitation";
import { useCampus } from "@/components/campuses/campus-context";
import { campusHref } from "@/services/campuses/campus.service";
import { prayerService } from "@/services/campuses/campus.data";
export function PrayerServiceBanner() {
  const { campus } = useCampus();
  return (
    <Invitation
      className="school-prayer-banner"
      eyebrow="CULTO ESPECIAL DE TERÇA-FEIRA"
      title={<em>{prayerService.title}</em>}
      description="Um tempo de oração, ministração e cuidado. Consulte a programação da sua unidade."
      href={campusHref("/eventos#culto-especial", campus, {
        tipo: "special_service",
      })}
      label="Saiba mais"
      image="/images/editorial-official/prayer-school.webp"
    />
  );
}
