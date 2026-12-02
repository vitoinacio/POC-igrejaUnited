import { continuityStyles } from "@/components/editorial/continuity.styles";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { Invitation } from "@/components/editorial/Invitation";
import { HistorySection } from "../components/HistorySection";
import { PurposeSection } from "../components/PurposeSection";
import { TimelineSection } from "../components/TimelineSection";
import { LeadershipSection } from "../components/LeadershipSection";
export function SobreView() {
  return (
    <div className={cn("ed-page about-view", continuityStyles.edPage)}>
      <PageHero
        eyebrow="SOBRE NÓS"
        title={
          <>
            Uma história
            <br />
            <em>guiada por Deus.</em>
          </>
        }
        description="Somos a Igreja United, uma comunidade de fé que existe para tornar Jesus conhecido, formar discípulos e ver igrejas se multiplicarem."
        mobileDescription="Conheça a Igreja United, sua origem, propósito e as pessoas que caminham conosco nesta jornada."
        image="/images/united-editorial/closing.webp"
        mobileImage="/images/united-editorial/heroMobile.webp"
        primary={{ href: "#historia", label: "Conheça nossa história" }}
        words={["FÉ", "DISCIPULADO", "COMUNIDADE", "MULTIPLICAÇÃO"]}
      />
      <HistorySection />
      <PurposeSection />
      <TimelineSection />
      <LeadershipSection />
      <Invitation
        eyebrow="CAMINHE CONOSCO"
        title={
          <>
            Faça parte
            <br />
            <em>da nossa história.</em>
          </>
        }
        href="/unidades"
        label="Encontre uma unidade"
      />
    </div>
  );
}
