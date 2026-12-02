import { continuityStyles } from "@/components/editorial/continuity.styles";
import { schoolsStyles } from "../styles/schools.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Invitation } from "@/components/editorial/Invitation";
import { SchoolTrail } from "../components/SchoolTrail";
import { PrayerServiceBanner } from "../components/PrayerServiceBanner";
import { SchoolBenefits } from "../components/SchoolBenefits";
import { SchoolFaq } from "../components/SchoolFaq";
import { SchoolAvailability } from "../components/SchoolAvailability";
export function EscolasView() {
  return (
    <div className={cn("ed-page schools-view", continuityStyles.edPage)}>
      <PageHero
        eyebrow="ESCOLAS UNITED"
        title={
          <>
            Formação para
            <br />
            <em>viver o propósito de Deus.</em>
          </>
        }
        mobileTitle={<em>Escolas</em>}
        description="Escolas e caminhos de aprendizado para conhecer, aprofundar e aplicar a Palavra na sua vida, na igreja e no mundo."
        mobileDescription="Formação para viver o propósito de Deus."
        image="/images/united-editorial/school.webp"
        focalPoint="right bottom"
        primary={{ href: "#trilha", label: "Inicie o caminho" }}
        secondary={{ href: "#como-participar", label: "Como participar" }}
        className={cn("schools-hero", schoolsStyles.schoolsHero)}
      />
      <section
        className={cn(
          "ed-band school-mobile-intro",
          schoolsStyles.schoolMobileIntro,
        )}
      >
        <SectionTransition />
        <div>
          <p className="px-eyebrow">SOBRE AS ESCOLAS</p>
          <h2>
            Caminhos de
            <br />
            <em>formação na United.</em>
          </h2>
          <p>
            Escolas e formações para desenvolver sua fé, aprofundar o
            conhecimento da Palavra e preparar você para servir com propósito.
          </p>
        </div>
        <div
          className={cn("school-intro-photo", schoolsStyles.schoolIntroPhoto)}
        >
          <Image
            unoptimized
            src="/images/editorial-official/worship.webp"
            alt="Comunidade em adoração"
            fill
            sizes="40vw"
          />
        </div>
      </section>
      <SchoolTrail />
      <PrayerServiceBanner />
      <SchoolBenefits />
      <SchoolFaq />
      <SchoolAvailability />
      <Invitation
        eyebrow="VIVA O PROPÓSITO NA PRÁTICA"
        title={
          <>
            Faça parte
            <br />
            <em>das Escolas United.</em>
          </>
        }
        description="Dê o próximo passo na sua jornada com Deus."
        href="#turmas"
        label="Inicie o caminho agora"
      />
    </div>
  );
}
