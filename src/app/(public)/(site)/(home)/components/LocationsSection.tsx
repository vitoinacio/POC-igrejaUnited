"use client";
import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { CampusFeature, CampusDetails, useCampus } from "@/shared/campuses";

import { campuses, campusHref } from "@/shared/campuses/model";

import { PaperWave } from "@/components/editorial/PaperWave";
export function LocationsSection() {
  const { campus } = useCampus();
  const others = campuses
    .filter((c) => c.id !== campus.id && c.source.status !== "pending")
    .slice(0, 3);
  return (
    <section
      className={cn("px-units home-units", homeStyles.homeUnits)}
      aria-labelledby="units-title"
    >
      <div className={cn("home-units-heading", homeStyles.homeUnitsHeading)}>
        <p className="px-eyebrow">NOSSAS UNIDADES</p>
        <h2 id="units-title">
          Uma igreja.
          <br />
          <em>Muitos lugares.</em>
        </h2>
        <p>Encontre uma comunidade perto de você.</p>
      </div>
      <CampusFeature />
      <div className={cn("home-unit-links", homeStyles.homeUnitLinks)}>
        {others.map((unit) => (
          <CampusDetails
            key={unit.id}
            campus={unit}
            className={cn("home-unit-link", homeStyles.homeUnitLink)}
          >
            <span>
              <span>{unit.name}</span>
              <small>{unit.city ?? unit.region}</small>
            </span>
            <span aria-hidden="true">→</span>
          </CampusDetails>
        ))}
        <Link
          href={campusHref("/unidades", campus)}
          className="px-btn px-btn-dark"
        >
          Conhecer nossas unidades<span aria-hidden="true">→</span>
        </Link>
      </div>
      <PaperWave color="#0e2c33" />
    </section>
  );
}
