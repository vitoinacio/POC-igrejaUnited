import { volunteerStyles } from "../styles/volunteer.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import Link from "next/link";
import { volunteerSteps } from "../volunteer.data";
export function VolunteerProcess() {
  return (
    <section
      id="como-servir"
      className={cn(
        "ed-band ed-teal volunteer-process",
        volunteerStyles.volunteerProcess,
      )}
    >
      <SectionTransition />
      <div>
        <p className="px-eyebrow">COMO SERVIR</p>
        <h2>
          É simples
          <br />
          <em>fazer parte.</em>
        </h2>
        <p>Procure a liderança da sua unidade.</p>
        <Link href="/unidades" className="px-text-link">
          Quero servir<span aria-hidden="true">→</span>
        </Link>
      </div>
      {volunteerSteps.map((step) => (
        <article key={step.number}>
          <span
            className={cn("ed-process-number", volunteerStyles.edProcessNumber)}
          >
            0{step.number}
          </span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>
      ))}
    </section>
  );
}
