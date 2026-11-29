import { SectionTransition } from "@/components/editorial/SectionTransition";
import { Target, Eye, Gem } from "lucide-react";
import { church } from "@/constants/church";
import { purpose } from "../about.data";
const icons = { Target, Eye, Gem };
export function PurposeSection() {
  return (
    <section className="ed-band ed-teal about-purpose">
      <SectionTransition />
      <div className="about-purpose-lead">
        <p className="px-eyebrow">NOSSO PROPÓSITO</p>
        <h2>
          <em>{church.motto}</em>
        </h2>
      </div>
      {purpose.map((item) => {
        const Icon = icons[item.icon];
        return (
          <article key={item.title}>
            <Icon aria-hidden="true" size={28} strokeWidth={1.5} />
            <h3>
              <em>{item.title}</em>
            </h3>
            <p>{item.text}</p>
          </article>
        );
      })}
    </section>
  );
}
