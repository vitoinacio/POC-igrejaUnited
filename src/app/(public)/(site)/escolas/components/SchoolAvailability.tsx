"use client";
import { schoolsStyles } from "../styles/schools.styles";
import { campusesStyles } from "@/shared/campuses/styles";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CampusSelector, useCampus } from "@/shared/campuses";
import { EmptyState } from "@/components/editorial/EmptyState";

import { campusContact, getSchoolOfferings } from "@/shared/campuses/model";
import { schools } from "../schools.data";
export function SchoolAvailability() {
  const { campus } = useCampus();
  const offerings = getSchoolOfferings(campus.id);
  return (
    <section
      id="turmas"
      className={cn(
        "ed-band school-availability",
        schoolsStyles.schoolAvailability,
      )}
    >
      <div>
        <p className="px-eyebrow">DISPONIBILIDADE POR UNIDADE</p>
        <h2>
          O próximo passo
          <br />
          <em>começa no seu campus.</em>
        </h2>
        <p>Consulte as escolas disponíveis na sua unidade.</p>
      </div>
      <div>
        <CampusSelector />
        <div
          className={cn("campus-panel", campusesStyles.campusPanel)}
          key={campus.id}
        >
          <h3>Turmas de {campus.shortName}</h3>
          {offerings.length ? (
            offerings.map((offering) => (
              <article key={offering.id}>
                <h4>
                  {schools.find((s) => s.id === offering.schoolId)?.title}
                </h4>
                <p>{offering.description}</p>
                {offering.enrollmentLink && (
                  <Link
                    href={offering.enrollmentLink}
                    className="px-btn px-btn-dark"
                  >
                    Ver inscrição autorizada
                  </Link>
                )}
              </article>
            ))
          ) : (
            <EmptyState
              title="Novas turmas serão divulgadas em breve."
              message="A equipe da unidade pode orientar seu próximo passo."
              href={campusContact(campus)}
            />
          )}
        </div>
      </div>
    </section>
  );
}
