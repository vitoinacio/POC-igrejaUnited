import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import { PaperWave } from "@/components/editorial/PaperWave";
import { participationSteps } from "../home.data";
import { ParticipationCard } from "./ParticipationCard";
export function NextStepsSection() {
  return (
    <section
      className={cn("px-journey", homeStyles.pxJourney)}
      aria-labelledby="journey-title"
    >
      <div className={cn("px-journey-inner", homeStyles.pxJourneyInner)}>
        <div className={cn("px-journey-heading", homeStyles.pxJourneyHeading)}>
          <p className="px-eyebrow">SEUS PRÓXIMOS PASSOS</p>
          <h2 id="journey-title">
            Fé que se
            <br />
            <em>vive junto.</em>
          </h2>
          <p
            className={cn(
              "px-journey-description",
              homeStyles.pxJourneyDescription,
            )}
          >
            Descubra maneiras de crescer na fé, se conectar com pessoas e servir
            na igreja.
          </p>
        </div>
        <div
          className={cn("px-journey-cards", homeStyles.pxJourneyCards)}
          aria-label="Caminhos para participar da United"
        >
          {participationSteps.map((step, index) => (
            <ParticipationCard key={step.title} step={step} index={index} />
          ))}
        </div>
      </div>
      <PaperWave color="#eee9df" />
    </section>
  );
}
