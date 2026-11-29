"use client";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { CampusSelector } from "@/components/campuses/CampusSelector";
import { useCampus } from "@/components/campuses/campus-context";
import { volunteerTeams } from "../volunteer.data";
import { VolunteerTeamCard } from "./VolunteerTeamCard";
export function VolunteerCatalog() {
  const { campus } = useCampus();
  return (
    <section id="equipes" className="ed-band volunteer-catalog">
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
        <div className="volunteer-teams">
          {volunteerTeams.map((team) => (
            <VolunteerTeamCard key={team.title} team={team} />
          ))}
        </div>
      </div>
    </section>
  );
}
