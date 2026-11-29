"use client";
import Link from "next/link";
import { CampusFeature } from "@/components/campuses/CampusFeature";
import { CampusDetails } from "@/components/campuses/CampusDetails";
import { useCampus } from "@/components/campuses/campus-context";
import { campuses } from "@/services/campuses/campus.data";
import { campusHref } from "@/services/campuses/campus.service";
import { PaperWave } from "@/components/editorial/PaperWave";
export function LocationsSection() {
  const { campus } = useCampus();
  const others = campuses
    .filter((c) => c.id !== campus.id && c.source.status !== "pending")
    .slice(0, 3);
  return (
    <section className="px-units home-units" aria-labelledby="units-title">
      <div className="home-units-heading">
        <p className="px-eyebrow">NOSSAS UNIDADES</p>
        <h2 id="units-title">
          Uma igreja.
          <br />
          <em>Muitos lugares.</em>
        </h2>
        <p>Encontre uma comunidade perto de você.</p>
      </div>
      <CampusFeature />
      <div className="home-unit-links">
        {others.map((unit) => (
          <CampusDetails key={unit.id} campus={unit} className="home-unit-link">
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
