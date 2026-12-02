import { ugroupsStyles } from "../styles/ugroups.styles";
import { cn } from "@/lib/utils";
import { MapPin, UsersRound, Sprout } from "lucide-react";
import { participationProcess } from "../ugroups.data";
const icons = { MapPin, UsersRound, Sprout };
export function GroupProcess() {
  return (
    <section
      className={cn("ed-band ugroups-process", ugroupsStyles.ugroupsProcess)}
    >
      <div>
        <p className="px-eyebrow">COMO FUNCIONA</p>
        <h2>
          É simples
          <br /> <em>fazer parte.</em>
        </h2>
      </div>
      {participationProcess.map((step, index) => {
        const Icon = icons[step.icon];
        return (
          <article key={step.title}>
            <Icon aria-hidden="true" size={25} strokeWidth={1.5} />
            <div>
              <h3>
                0{index + 1}. {step.title}
              </h3>
              <p>{step.text}</p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
