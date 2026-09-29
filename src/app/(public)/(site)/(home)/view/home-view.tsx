import { PageHero } from "@/components/page-hero";
import { CommunitySection } from "../components/CommunitySection";
import { FinalCtaSection } from "../components/FinalCtaSection";
import { GrowthJourneySection } from "../components/GrowthJourneySection";
import { LocationsSection } from "../components/LocationsSection";
import { ScriptureSection } from "../components/ScriptureSection";
import { StartHereSection } from "../components/StartHereSection";
import { UnitedLifeSection } from "../components/UnitedLifeSection";
import { UpcomingEventsSection } from "../components/UpcomingEventsSection";

export function HomeView() {
  return (
    <>
      <PageHero
        eyebrow="Bem-vindo à"
        title="Igreja United"
        description="Alcançar, construir e empoderar vidas através da palavra transformadora de Jesus Cristo."
        image="/images/hero-home.jpg"
        primary={{ label: "Encontrar uma unidade", href: "/unidades" }}
        secondary={{ label: "Conheça mais sobre nós", href: "/sobre-nos" }}
      />
      <StartHereSection />
      <CommunitySection />
      <ScriptureSection />
      <GrowthJourneySection />
      <UnitedLifeSection />
      <UpcomingEventsSection />
      <LocationsSection />
      <FinalCtaSection />
    </>
  );
}
