import { schoolsStyles } from "../styles/schools.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { BookOpen, Sprout, UsersRound } from "lucide-react";
import { schoolValues } from "../schools.data";
const icons = { BookOpen, Sprout, UsersRound };
export function SchoolBenefits() {
  return (
    <section
      className={cn("ed-band school-benefits", schoolsStyles.schoolBenefits)}
    >
      <SectionTransition />
      <div>
        <p className="px-eyebrow">O QUE VOCÊ VAI VIVER</p>
        <h2>
          Um caminho de
          <br />
          <em>crescimento integral.</em>
        </h2>
      </div>
      {schoolValues.map((value) => {
        const Icon = icons[value.icon];
        return (
          <article key={value.title}>
            <Icon aria-hidden="true" size={28} strokeWidth={1.5} />
            <h3>
              <em>{value.title}</em>
            </h3>
            <p>{value.text}</p>
          </article>
        );
      })}
    </section>
  );
}
