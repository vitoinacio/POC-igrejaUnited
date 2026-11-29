import Link from "next/link";
import { church } from "@/constants/church";
import { GoldOrbit } from "@/components/editorial/GoldOrbit";
import { PaperWave } from "@/components/editorial/PaperWave";
export function HomeHero() {
  return (
    <section className="px-hero" aria-labelledby="home-title">
      <picture className="px-hero-photo">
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
      <div className="px-hero-shade" />
      <div className="px-light" />
      <div className="px-hero-copy">
        <p className="px-eyebrow">IGREJA UNITED</p>
        <h1 id="home-title">
          <span className="px-title-line">
            <span>Uma casa para</span>
          </span>
          <span className="px-title-line">
            <em>caminhar junto.</em>
          </span>
        </h1>
        <p>{church.motto}</p>
        <div className="px-actions">
          <Link href="/unidades" className="px-btn px-btn-pale">
            Encontre uma unidade<span aria-hidden="true">→</span>
          </Link>
          <Link href="/sobre-nos" className="px-btn px-btn-outline">
            Conheça a United<span aria-hidden="true">→</span>
          </Link>
        </div>
        <a className="px-explore" href="#historia">
          <span className="px-round" aria-hidden="true">
            ↓
          </span>
          <span>EXPLORE A UNITED</span>
        </a>
      </div>
      <p className="px-hero-words" aria-hidden="true">
        ADORAÇÃO
        <br />
        COMUNHÃO
        <br />
        DISCIPULADO
        <br />
        MISSÃO
      </p>
      <div className="px-glass" aria-hidden="true" />
      <GoldOrbit />
      <PaperWave shape="a" color="#eee9df" />
    </section>
  );
}
