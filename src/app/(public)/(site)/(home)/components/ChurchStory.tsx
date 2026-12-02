import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { PaperWave } from "@/components/editorial/PaperWave";
import { ApostlesCollage } from "@/components/apostles-story/ApostlesCollage";
import { RioBackdrop } from "@/components/apostles-story/RioBackdrop";
import { church } from "@/constants/church";
export function ChurchStory() {
  return (
    <section
      id="historia"
      className={cn("px-story", homeStyles.pxStory)}
      aria-labelledby="story-title"
    >
      <RioBackdrop />
      <ApostlesCollage className={cn("px-story-art", homeStyles.pxStoryArt)} />
      <div className={cn("px-story-copy", homeStyles.pxStoryCopy)}>
        <p className="px-eyebrow">NOSSA HISTÓRIA</p>
        <h2 id="story-title">
          <em>
            Enviados por Deus
            <br /> ao Brasil.
          </em>
        </h2>
        <p>{church.calling}</p>
        <Link href="/sobre-nos" className="px-text-link">
          Conheça nossa história<span aria-hidden="true">→</span>
        </Link>
      </div>
      <PaperWave color="#173c41" />
    </section>
  );
}
