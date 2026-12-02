import { homeStyles } from "../styles/home.styles";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { GoldOrbit } from "@/components/editorial/GoldOrbit";
export function FinalCtaSection() {
  return (
    <section
      className={cn("px-closing", homeStyles.pxClosing)}
      aria-labelledby="closing-title"
    >
      <Image
        unoptimized
        className={cn("px-closing-photo", homeStyles.pxClosingPhoto)}
        src="/images/united-editorial/closing.webp"
        alt=""
        fill
        sizes="100vw"
      />
      <div className={cn("px-closing-shade", homeStyles.pxClosingShade)} />
      <div className={cn("px-closing-copy", homeStyles.pxClosingCopy)}>
        <p className="px-eyebrow">EXISTE UM LUGAR PARA VOCÊ AQUI</p>
        <h2 id="closing-title">
          Venha como está.
          <br />
          <em>Caminhe conosco.</em>
        </h2>
        <Link href="/unidades" className="px-btn px-btn-pale">
          Encontre uma unidade<span aria-hidden="true">→</span>
        </Link>
      </div>
      <GoldOrbit closing />
    </section>
  );
}
