import { continuityStyles } from "@/components/editorial/continuity.styles";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { Invitation } from "@/components/editorial/Invitation";
import { UnitExplorer } from "../components/UnitExplorer";
export function UnidadesView() {
  return (
    <div className={cn("ed-page units-view", continuityStyles.edPage)}>
      <PageHero
        eyebrow="UNIDADES"
        title={
          <>
            Uma igreja.
            <br />
            <em>Muitos lugares.</em>
          </>
        }
        description="Uma igreja em vários lugares. Encontre uma comunidade perto de você."
        image="/images/editorial-official/worship.webp"
        imageAlt="Comunidade da Igreja United reunida em um culto"
        primary={{
          href: "#encontrar-unidade",
          label: "Encontrar minha unidade",
        }}
        words={["COMUNIDADE", "ADORAÇÃO", "DISCIPULADO", "SERVIÇO", "MISSÃO"]}
      />
      <UnitExplorer />
      <Invitation
        eyebrow="EXISTE UMA UNIDADE PARA VOCÊ"
        title={<>Visite uma unidade.</>}
        href="#encontrar-unidade"
        label="Encontrar minha unidade"
      />
    </div>
  );
}
