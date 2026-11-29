"use client";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { useMemo, useState } from "react";
import Image from "next/image";
import { EmptyState } from "@/components/editorial/EmptyState";
import { useCampus } from "@/components/campuses/campus-context";
import { groupCategories } from "@/services/campuses/campus.data";
import {
  campusContact,
  getCampusGroups,
} from "@/services/campuses/campus.service";
import { GroupCard } from "./GroupCard";
export function GroupResults() {
  const { campus } = useCampus();
  const [profile, setProfile] = useState("Todos");
  const groups = useMemo(
    () => getCampusGroups(campus.id, profile),
    [campus.id, profile],
  );
  const allGroups = getCampusGroups(campus.id);
  return (
    <section id="ugroups" className="ed-band ugroups-results campus-panel">
      <SectionTransition />
      <div className="ugroups-results-heading">
        <p className="px-eyebrow">UGROUPS DESTE CAMPUS</p>
        <h2>
          UGroups
          <br />
          <em>de {campus.shortName}.</em>
        </h2>
        <p>Veja os grupos publicados para esta unidade.</p>
      </div>
      <div>
        <p className="ugroups-context">
          <strong>UGroups do campus {campus.shortName}</strong>
          <span>Abaixo estão apenas os grupos desta unidade.</span>
        </p>
        <div
          className="filter-chips"
          role="group"
          aria-label="Filtrar UGroups por perfil"
        >
          {["Todos", ...groupCategories].map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={profile === category}
              onClick={() => setProfile(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <p className="ed-result-count" aria-live="polite">
          {groups.length} grupos publicados · {campus.shortName}
        </p>
        {groups.length ? (
          <div className="ugroups-rail">
            {groups.map((group) => (
              <GroupCard key={group.id} group={group} campus={campus} />
            ))}
          </div>
        ) : (
          <div className="ugroups-empty">
            <Image
              unoptimized
              src="/images/editorial-official/ugroups.webp"
              width={250}
              height={250}
              alt="Arte oficial UGroups"
            />
            <EmptyState
              title={
                allGroups.length
                  ? "Nenhum grupo corresponde a este perfil."
                  : "Ainda não temos UGroups publicados para esta unidade."
              }
              message="Converse com a equipe local para conhecer os grupos disponíveis."
              href={campusContact(campus)}
              onClear={
                profile !== "Todos" ? () => setProfile("Todos") : undefined
              }
            />
          </div>
        )}
        <a href="#selecionar-campus" className="px-text-link">
          Escolher outra unidade<span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
