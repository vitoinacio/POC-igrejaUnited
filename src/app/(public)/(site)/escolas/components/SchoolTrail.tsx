import { schoolsStyles } from "../styles/schools.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import Link from "next/link";
import { schools } from "../schools.data";
import { SchoolCard } from "./SchoolCard";
export function SchoolTrail() {
  return (
    <section
      id="trilha"
      className={cn("ed-band school-trail", schoolsStyles.schoolTrail)}
    >
      <SectionTransition />
      <div
        className={cn("school-trail-heading", schoolsStyles.schoolTrailHeading)}
      >
        <p className="px-eyebrow">CAMINHO RECOMENDADO</p>
        <h2>
          Sua jornada de
          <br />
          <em>formação na Igreja United.</em>
        </h2>
        <p>
          Uma sequência de escolas para firmar sua base, aprofundar seu
          conhecimento e desenvolver seus dons.
        </p>
      </div>
      <ol className={cn("school-trail-cards", schoolsStyles.schoolTrailCards)}>
        {schools.map((school, index) => (
          <li key={school.id}>
            <SchoolCard school={school} index={index} />
          </li>
        ))}
      </ol>
      <div className={cn("school-trail-note", schoolsStyles.schoolTrailNote)}>
        <p>
          <strong>Comece agora a sua jornada.</strong>
          <span>
            Primeiros Passos → Escola United (EU) → Escola de Ministério (EDM).
          </span>
        </p>
        <p>As ofertas e datas podem variar conforme o campus.</p>
        <Link className="px-btn px-btn-dark" href="#turmas">
          Inicie o caminho nas Escolas<span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
