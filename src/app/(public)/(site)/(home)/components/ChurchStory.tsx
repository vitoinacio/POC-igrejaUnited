import Link from "next/link";
import { PaperWave } from "@/components/editorial/PaperWave";
import { ApostlesCollage } from "@/components/apostles-story/ApostlesCollage";
import { RioBackdrop } from "@/components/apostles-story/RioBackdrop";
import { church } from "@/constants/church";
export function ChurchStory() {
  return (
    <section id="historia" className="px-story" aria-labelledby="story-title">
      <RioBackdrop />
      <ApostlesCollage className="px-story-art" />
      <div className="px-story-copy">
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
