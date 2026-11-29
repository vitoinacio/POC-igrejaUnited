"use client";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { campuses } from "@/services/campuses/campus.data";
import { normalizeSearch } from "@/services/campuses/campus.service";
import { useCampus } from "@/components/campuses/campus-context";
import { EmptyState } from "@/components/editorial/EmptyState";
import { UnitCard } from "./UnitCard";
import { UnitSpotlight } from "./UnitSpotlight";
import { UnitSchedules } from "./UnitSchedules";
import { ExpansionSection } from "./ExpansionSection";
export function UnitExplorer() {
  const { campus } = useCampus();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("Todas");
  const regions = ["Todas", ...new Set(campuses.map((c) => c.region))];
  const results = useMemo(
    () =>
      campuses.filter(
        (c) =>
          c.active &&
          (region === "Todas" || c.region === region) &&
          normalizeSearch(
            c.name + " " + c.city + " " + c.address + " " + c.region,
          ).includes(normalizeSearch(query)),
      ),
    [query, region],
  );
  const featured =
    results.find((c) => c.id === campus.id) ??
    results.find((c) => c.source.status !== "pending") ??
    results[0];
  const clear = () => {
    setQuery("");
    setRegion("Todas");
  };
  return (
    <>
      <section id="encontrar-unidade" className="ed-band unit-finder">
        <SectionTransition />
        <div>
          <p className="px-eyebrow">ENCONTRE UMA UNIDADE</p>
          <h2>
            Encontre a comunidade
            <br />
            <em>mais próxima de você.</em>
          </h2>
        </div>
        <div>
          <label className="unit-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">
              Busque por bairro, cidade ou unidade
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busque por bairro, cidade ou unidade"
            />
          </label>
          <div
            className="filter-chips"
            role="group"
            aria-label="Filtrar unidades por região"
          >
            {regions.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={region === item}
                onClick={() => setRegion(item)}
              >
                {item === "Todas" ? "Todas as unidades" : item}
              </button>
            ))}
          </div>
        </div>
      </section>
      {featured && <UnitSpotlight campus={featured} />}
      <section className="ed-band unit-directory">
        {featured && <SectionTransition />}
        <div className="unit-directory-heading">
          <p className="px-eyebrow">NOSSAS UNIDADES</p>
          <h2>
            Conheça as
            <br />
            <em>unidades da United.</em>
          </h2>
          <p>
            Encontre uma comunidade e faça parte daquilo que Deus está fazendo.
          </p>
          <p className="ed-result-count" aria-live="polite">
            {results.length} unidades encontradas
          </p>
        </div>
        {results.length ? (
          <div className="unit-grid">
            {results.map((unit) => (
              <UnitCard key={unit.id} campus={unit} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="Nenhuma unidade encontrada"
            message="Tente outro nome ou região."
            onClear={clear}
          />
        )}
      </section>
      <ExpansionSection />
      <UnitSchedules campuses={results} />
    </>
  );
}
