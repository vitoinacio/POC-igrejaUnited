import { continuityStyles } from "@/components/editorial/continuity.styles";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { Invitation } from "@/components/editorial/Invitation";
import { VolunteerCatalog } from "../components/VolunteerCatalog";
import { VolunteerProcess } from "../components/VolunteerProcess";
export function VoluntariadoView() {
  return (
    <div className={cn("ed-page volunteer-view", continuityStyles.edPage)}>
      <PageHero
        eyebrow="VOLUNTARIADO"
        title={
          <>
            Sirva com
            <br />
            <em>propósito.</em>
          </>
        }
        description="Use seus dons, seu tempo e seu coração para abençoar pessoas e fazer parte do que Deus está construindo."
        image="/images/editorial-official/placeholder.webp"
        imageAlt="Credenciais de voluntários da Igreja United"
        focalPoint="center 40%"
        primary={{ href: "#equipes", label: "Conhecer as equipes" }}
        secondary={{ href: "#como-servir", label: "Como servir" }}
      />
      <VolunteerCatalog />
      <VolunteerProcess />
      <Invitation
        eyebrow="FAÇA PARTE"
        title={
          <>
            Coloque seus dons
            <br />
            <em>a serviço das pessoas.</em>
          </>
        }
        href="/unidades"
        label="Encontre sua unidade"
        image="/images/editorial-official/worship.webp"
      />
    </div>
  );
}
