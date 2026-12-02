import { aboutStyles } from "../styles/about.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import { ApostlesCollage } from "@/components/apostles-story/ApostlesCollage";
import { RioBackdrop } from "@/components/apostles-story/RioBackdrop";
import { church } from "@/constants/church";
export function HistorySection() {
  return (
    <section
      id="historia"
      className={cn("ed-band about-history", aboutStyles.aboutHistory)}
    >
      <SectionTransition />
      <RioBackdrop />
      <ApostlesCollage inset="/images/united-editorial/agenda.webp" />
      <div>
        <p className="px-eyebrow">NOSSA HISTÓRIA</p>
        <h2>
          Josh e Hanna
          <br />
          <em>Adams.</em>
        </h2>
        <p>{church.calling}</p>
      </div>
    </section>
  );
}
