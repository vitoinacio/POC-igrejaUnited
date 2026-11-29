import { SectionTransition } from "@/components/editorial/SectionTransition";
import Image from "next/image";
export function LeadershipSection() {
  return (
    <section className="ed-band ed-teal about-leadership">
      <SectionTransition />
      <div>
        <p className="px-eyebrow">NOSSOS APÓSTOLOS</p>
        <h2>
          Pessoas que servem
          <br />
          <em>com propósito.</em>
        </h2>
        <p>
          Uma vida dedicada a pregar o evangelho, formar discípulos e espalhar
          igrejas.
        </p>
      </div>
      <div className="leadership-portrait">
        <Image
          unoptimized
          src="/images/editorial-official/apostolos.webp"
          alt="Apóstolos Josh e Hanna Adams"
          fill
          sizes="(max-width:740px) 88vw, 35vw"
        />
        <div>
          <h3>Josh e Hanna Adams</h3>
          <p>APÓSTOLOS</p>
        </div>
      </div>
    </section>
  );
}
