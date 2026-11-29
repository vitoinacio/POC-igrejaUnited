"use client";
import Image from "next/image";
import { DetailDialog } from "@/components/detail-dialog/DetailDialog";
import { useCampus } from "@/components/campuses/campus-context";
import { campusHref } from "@/services/campuses/campus.service";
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
    <article className="school-step">
      <DetailDialog
        className="school-card"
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
        <span className="school-card-photo">
          <Image
            unoptimized
            src={school.image}
            alt={school.imageAlt}
            fill
            sizes="(max-width:740px) 175px, 25vw"
          />
        </span>
        <span className="school-number">{index + 1}</span>
        <span className="school-card-body">
          <span role="heading" aria-level={3}>
            {school.title}
          </span>
          <span>{school.description}</span>
        </span>
      </DetailDialog>
    </article>
  );
}
