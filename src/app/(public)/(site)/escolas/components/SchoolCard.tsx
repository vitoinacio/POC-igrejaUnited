"use client";
import { schoolsStyles } from "../styles/schools.styles";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import { useCampus } from "@/shared/campuses";
import { campusHref } from "@/shared/campuses/model";
import type { School } from "../schools.types";
export function SchoolCard({
  school,
  index,
}: {
  school: School;
  index: number;
}) {
  const { campus } = useCampus();
  return (
    <article className={cn("school-step", schoolsStyles.schoolStep)}>
      <DetailDialog
        className={cn("school-card", schoolsStyles.schoolCard)}
        title={school.title}
        description={school.description}
        eyebrow={"ETAPA " + (index + 1) + " · FORMAÇÃO RECOMENDADA"}
        details={[
          "Disponibilidade, duração e critérios são informados pela equipe do campus.",
          "Campus selecionado: " + campus.shortName,
        ]}
        action={{
          href: campusHref("/escolas#turmas", campus),
          label: "Consultar turmas",
        }}
      >
        <span
          className={cn("school-card-photo", schoolsStyles.schoolCardPhoto)}
        >
          <Image
            unoptimized
            src={school.image}
            alt={school.imageAlt}
            fill
            sizes="(max-width:740px) 175px, 25vw"
          />
        </span>
        <span className={cn("school-number", schoolsStyles.schoolNumber)}>
          {index + 1}
        </span>
        <span className={cn("school-card-body", schoolsStyles.schoolCardBody)}>
          <span role="heading" aria-level={3}>
            {school.title}
          </span>
          <span>{school.description}</span>
        </span>
      </DetailDialog>
    </article>
  );
}
