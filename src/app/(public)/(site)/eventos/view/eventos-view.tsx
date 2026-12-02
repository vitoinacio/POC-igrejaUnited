import { continuityStyles } from "@/components/editorial/continuity.styles";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { Invitation } from "@/components/editorial/Invitation";
import { AgendaDashboard } from "../components/AgendaDashboard";
import { PrayerServiceNotice } from "../components/PrayerServiceNotice";
export function EventosView({ initialType }: { initialType?: string }) {
  return (
    <div className={cn("ed-page agenda-view", continuityStyles.edPage)}>
      <PageHero
        eyebrow="AGENDA"
        title={
          <>
            Cada campus,
            <br />
            <em>uma agenda única.</em>
          </>
        }
        mobileTitle={
          <>
            Agenda da
            <br />
            <em>Igreja United.</em>
          </>
        }
        description="Cultos, séries, encontros e eventos de cada campus, com uma programação própria."
        mobileDescription="Encontros, séries, eventos e tudo o que acontece na sua igreja, em cada campus."
        image="/images/united-editorial/hero.webp"
        mobileImage="/images/united-editorial/closing.webp"
      />
      <AgendaDashboard initialType={initialType} />
      <PrayerServiceNotice />
      <Invitation
        eyebrow="CADA CAMPUS, UMA COMUNIDADE"
        title={<em>Encontre seu lugar na agenda.</em>}
        href="/unidades"
        label="Conheça todas as unidades"
      />
    </div>
  );
}
