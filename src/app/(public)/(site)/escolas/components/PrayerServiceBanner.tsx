"use client";
import { schoolsStyles } from "../styles/schools.styles";
import { cn } from "@/lib/utils";
import { Invitation } from "@/components/editorial/Invitation";
import { useCampus } from "@/shared/campuses";
import { campusHref, prayerService } from "@/shared/campuses/model";

export function PrayerServiceBanner() {
  const { campus } = useCampus();
  return (
    <Invitation
      className={cn("school-prayer-banner", schoolsStyles.schoolPrayerBanner)}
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
