import { HomeHero } from "../components/HomeHero";
import { WorshipForeground } from "../components/WorshipForeground";
import { ChurchStory } from "../components/ChurchStory";
import { NextStepsSection } from "../components/NextStepsSection";
import { UpcomingEventsSection } from "../components/UpcomingEventsSection";
import { LocationsSection } from "../components/LocationsSection";
import { FinalCtaSection } from "../components/FinalCtaSection";
import { HomeMotion } from "../components/HomeMotion";
import "./home.css";
export function HomeView() {
  return (
    <div className="px-home">
      <HomeHero />
      <WorshipForeground />
      <ChurchStory />
      <NextStepsSection />
      <UpcomingEventsSection />
      <LocationsSection />
      <FinalCtaSection />
      <HomeMotion />
    </div>
  );
}
