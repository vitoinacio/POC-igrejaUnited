import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { GoldOrbit } from "./GoldOrbit";
import { SectionTransition } from "./SectionTransition";
import { photoStyle } from "./photo-treatment";
export function Invitation({
  eyebrow,
  title,
  description,
  href,
  label,
  image = "/images/united-editorial/closing.webp",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  href: string;
  label: string;
  image?: string;
  className?: string;
}) {
  return (
    <section className={"ed-invitation " + className}>
      <SectionTransition shape="a">
        <Image
          unoptimized
          src={image}
          alt=""
          fill
          sizes="100vw"
          style={photoStyle(image)}
        />
        <div className="ed-invitation-shade" />
        <GoldOrbit closing />
      </SectionTransition>
      <div className="ed-invitation-inner">
        <div>
          <p className="px-eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
        </div>
        {description && <p>{description}</p>}
        <Link href={href} className="px-btn px-btn-pale">
          {label}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
