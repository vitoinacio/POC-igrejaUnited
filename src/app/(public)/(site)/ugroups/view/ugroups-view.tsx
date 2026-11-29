import { SectionTransition } from "@/components/editorial/SectionTransition";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Invitation } from "@/components/editorial/Invitation";
import { UGroupExplorer } from "../components/ugroup-explorer";
import { GroupProcess } from "../components/GroupProcess";
import { CommunitySection } from "../components/CommunitySection";
import "./ugroups.css";
export function UGroupsView() {
  return (
    <div className="ed-page ugroups-view">
      <PageHero
        eyebrow="UGROUPS"
        title={
          <>
            Vida em
            <br />
            <em>comunidade.</em>
          </>
        }
        description="Mais do que encontros, são relacionamentos reais que nos aproximam de Deus e uns dos outros."
        image="/images/editorial-official/recreio.webp"
        imageAlt="Pessoas da comunidade United Recreio conversando"
        focalPoint="center 30%"
        primary={{
          href: "#selecionar-campus",
          label: "Encontre os UGroups da sua unidade",
        }}
        secondary={{ href: "#sobre-ugroups", label: "Saiba mais" }}
      />
      <section id="sobre-ugroups" className="ed-band ugroups-intro">
        <SectionTransition />
        <div>
          <p className="px-eyebrow">UGROUPS POR UNIDADE</p>
          <h2>
            Cada unidade tem
            <br />
            <em>os seus próprios UGroups.</em>
          </h2>
        </div>
        <p>
          Os UGroups são organizados por unidade (campus), com grupos, locais e
          horários específicos de cada região. Escolha a sua unidade para ver os
          grupos disponíveis.
        </p>
        <div className="ugroups-art">
          <Image
            unoptimized
            src="/images/editorial-official/ugroups.webp"
            alt="Arte oficial UGroups sobre tecido"
            fill
            sizes="25vw"
          />
        </div>
      </section>
      <UGroupExplorer />
      <GroupProcess />
      <CommunitySection />
      <Invitation
        eyebrow="ENCONTRE O SEU"
        title={
          <>
            Veja os UGroups
            <br />
            <em>da sua unidade.</em>
          </>
        }
        href="#selecionar-campus"
        label="Escolher outra unidade"
      />
    </div>
  );
}
