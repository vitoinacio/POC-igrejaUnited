import { SectionTransition } from "@/components/editorial/SectionTransition";
import Image from "next/image";
import { timeline } from "../about.data";
import { RioBackdrop } from "@/components/apostles-story/RioBackdrop";
export function TimelineSection() {
  return (
    <section className="ed-band about-timeline">
      <SectionTransition />
      <RioBackdrop />
      <div>
        <p className="px-eyebrow">NOSSA JORNADA</p>
        <h2>
          Uma jornada
          <br />
          <em>de fé e expansão.</em>
        </h2>
        <p>O chamado e o propósito que nos movem.</p>
      </div>
      <ol>
        {timeline.map((item) => (
          <li key={item.title}>
            <div className="timeline-photo">
              <Image
                unoptimized
                src={item.image}
                alt={item.alt}
                fill
                sizes="18vw"
              />
            </div>
            <div>
              <span className="ed-micro">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
