"use client";
import { volunteerStyles } from "../styles/volunteer.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { CampusSelector, useCampus } from "@/shared/campuses";

import { volunteerTeams } from "../volunteer.data";
import { VolunteerTeamCard } from "./VolunteerTeamCard";
export function VolunteerCatalog() {
  const { campus } = useCampus();
  return (
    <section
      id="equipes"
      className={cn(
        "ed-band volunteer-catalog",
        volunteerStyles.volunteerCatalog,
      )}
    >
      <SectionTransition shape="a" />
      <div>
        <p className="px-eyebrow">UM CORAÇÃO DISPONÍVEL</p>
        <h2>
          Diferentes dons.
          <br />
          <em>Um mesmo propósito.</em>
        </h2>
        <p>
          Conheça as áreas de serviço e converse com sua unidade sobre as
          equipes disponíveis.
        </p>
      </div>
      <div>
        <CampusSelector />
        <p className="ed-data-note">
          Como servir em {campus.shortName}: confirme a disponibilidade das
          equipes com a liderança local.
        </p>
        <div className={cn("volunteer-teams", volunteerStyles.volunteerTeams)}>
          {volunteerTeams.map((team) => (
            <VolunteerTeamCard key={team.title} team={team} />
          ))}
        </div>
      </div>
    </section>
  );
}
