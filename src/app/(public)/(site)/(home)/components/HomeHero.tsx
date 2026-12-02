import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { church } from "@/constants/church";
import { GoldOrbit } from "@/components/editorial/GoldOrbit";
import { PaperWave } from "@/components/editorial/PaperWave";
export function HomeHero() {
  return (
    <section
      className={cn("px-hero", homeStyles.pxHero)}
      aria-labelledby="home-title"
    >
      <picture className={cn("px-hero-photo", homeStyles.pxHeroPhoto)}>
        <source
          media="(max-width:740px)"
          srcSet="/images/united-editorial/heroMobile.webp"
        />
        <img
          src="/images/united-editorial/hero.webp"
          alt="Mulher adorando em meio à comunidade"
          width="1122"
          height="410"
          fetchPriority="high"
        />
      </picture>
      <div className={cn("px-hero-shade", homeStyles.pxHeroShade)} />
      <div className={cn("px-light", homeStyles.pxLight)} />
      <div className={cn("px-hero-copy", homeStyles.pxHeroCopy)}>
        <p className="px-eyebrow">IGREJA UNITED</p>
        <h1 id="home-title">
          <span className={cn("px-title-line", homeStyles.pxTitleLine)}>
            <span>Uma casa para</span>
          </span>
          <span className={cn("px-title-line", homeStyles.pxTitleLine)}>
            <em>caminhar junto.</em>
          </span>
        </h1>
        <p>{church.motto}</p>
        <div className={cn("px-actions", homeStyles.pxActions)}>
          <Link href="/unidades" className="px-btn px-btn-pale">
            Encontre uma unidade<span aria-hidden="true">→</span>
          </Link>
          <Link href="/sobre-nos" className="px-btn px-btn-outline">
            Conheça a United<span aria-hidden="true">→</span>
          </Link>
        </div>
        <a className={cn("px-explore", homeStyles.pxExplore)} href="#historia">
          <span className="px-round" aria-hidden="true">
            ↓
          </span>
          <span>EXPLORE A UNITED</span>
        </a>
      </div>
      <p
        className={cn("px-hero-words", homeStyles.pxHeroWords)}
        aria-hidden="true"
      >
        ADORAÇÃO
        <br />
        COMUNHÃO
        <br />
        DISCIPULADO
        <br />
        MISSÃO
      </p>
      <div className={cn("px-glass", homeStyles.pxGlass)} aria-hidden="true" />
      <GoldOrbit />
      <PaperWave shape="a" color="#eee9df" />
    </section>
  );
}
