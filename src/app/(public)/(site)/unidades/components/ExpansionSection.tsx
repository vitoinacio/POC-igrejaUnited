import { unitsStyles } from "../styles/units.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
export function ExpansionSection() {
  return (
    <section
      className={cn(
        "ed-band ed-teal unit-expansion",
        unitsStyles.unitExpansion,
      )}
    >
      <SectionTransition />
      <div>
        <p className="px-eyebrow">ESTAMOS EM EXPANSÃO</p>
        <h2>
          Uma igreja em
          <br />
          <em>constante expansão.</em>
        </h2>
      </div>
      <p>
        Seguimos construindo comunidades, para que mais pessoas conheçam a vida
        que há em Jesus.
      </p>
      <svg aria-hidden="true" viewBox="0 0 500 150">
        <path
          d="M5 120Q90 0 160 95T315 65 490 25M5 135Q120 75 220 110T490 40"
          fill="none"
          stroke="currentColor"
        />
        <circle cx="160" cy="95" r="4" />
        <circle cx="315" cy="65" r="4" />
        <circle cx="490" cy="25" r="4" />
      </svg>
      <p className="expansion-caption">
        Uma igreja,
        <br />
        <em>vários locais.</em>
      </p>
    </section>
  );
}
