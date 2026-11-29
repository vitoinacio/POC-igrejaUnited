import { photoStyle } from "@/components/editorial/photo-treatment";
import Link from "next/link";
import { IntroMotion } from "@/components/editorial/IntroMotion";
import { GoldOrbit } from "@/components/editorial/GoldOrbit";
import type { PageHeroProps } from "./page-hero.types";
export function PageHero({
  eyebrow,
  title,
  mobileTitle,
  description,
  mobileDescription,
  image,
  mobileImage,
  imageAlt = "",
  focalPoint = "center",
  words,
  primary,
  secondary,
  className = "",
}: PageHeroProps) {
  return (
    <section className={"ed-hero " + className}>
      <picture className="ed-hero-photo intro-photo">
        {mobileImage && (
          <source media="(max-width:740px)" srcSet={mobileImage} />
        )}
        <img
          src={image}
          alt={imageAlt}
          width="1440"
          height="430"
          fetchPriority="high"
          style={photoStyle(image, focalPoint)}
        />
      </picture>
      <div className="ed-hero-shade" />
      <div className="ed-hero-copy">
        <p className="px-eyebrow">{eyebrow}</p>
        <h1>
          <span className={mobileTitle ? "ed-desktop-copy" : undefined}>
            {title}
          </span>
          {mobileTitle && <span className="ed-mobile-copy">{mobileTitle}</span>}
        </h1>
        <p className={mobileDescription ? "ed-desktop-copy" : undefined}>
          {description}
        </p>
        {mobileDescription && (
          <p className="ed-mobile-copy">{mobileDescription}</p>
        )}
        {(primary || secondary) && (
          <div className="ed-hero-actions">
            {primary && (
              <Link href={primary.href} className="px-btn px-btn-pale">
                {primary.label}
                <span aria-hidden="true">→</span>
              </Link>
            )}
            {secondary && (
              <Link href={secondary.href} className="px-btn px-btn-outline">
                {secondary.label}
                <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        )}
      </div>
      {words && (
        <p className="ed-hero-words" aria-hidden="true">
          {words.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </p>
      )}
      <GoldOrbit />
      <IntroMotion />
    </section>
  );
}
