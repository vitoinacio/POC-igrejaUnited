import Image from "next/image";
import Link from "next/link";
import { GoldOrbit } from "@/components/editorial/GoldOrbit";
export function FinalCtaSection() {
  return (
    <section className="px-closing" aria-labelledby="closing-title">
      <Image
        unoptimized
        className="px-closing-photo"
        src="/images/united-editorial/closing.webp"
        alt=""
        fill
        sizes="100vw"
      />
      <div className="px-closing-shade" />
      <div className="px-closing-copy">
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
