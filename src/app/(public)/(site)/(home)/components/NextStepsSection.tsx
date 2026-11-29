import { PaperWave } from "@/components/editorial/PaperWave";
import { participationSteps } from "../home.data";
import { ParticipationCard } from "./ParticipationCard";
export function NextStepsSection() {
  return (
    <section className="px-journey" aria-labelledby="journey-title">
      <div className="px-journey-inner">
        <div className="px-journey-heading">
          <p className="px-eyebrow">SEUS PRÓXIMOS PASSOS</p>
          <h2 id="journey-title">
            Fé que se
            <br />
            <em>vive junto.</em>
          </h2>
          <p className="px-journey-description">
            Descubra maneiras de crescer na fé, se conectar com pessoas e servir
            na igreja.
          </p>
        </div>
        <div
          className="px-journey-cards"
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
