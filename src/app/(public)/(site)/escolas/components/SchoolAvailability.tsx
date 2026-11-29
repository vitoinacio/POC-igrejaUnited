"use client";
import Link from "next/link";
import { CampusSelector } from "@/components/campuses/CampusSelector";
import { EmptyState } from "@/components/editorial/EmptyState";
import { useCampus } from "@/components/campuses/campus-context";
import {
  campusContact,
  getSchoolOfferings,
} from "@/services/campuses/campus.service";
import { schools } from "../schools.data";
export function SchoolAvailability() {
  const { campus } = useCampus();
  const offerings = getSchoolOfferings(campus.id);
  return (
    <section id="turmas" className="ed-band school-availability">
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
        <div className="campus-panel" key={campus.id}>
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
