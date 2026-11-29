"use client";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import Link from "next/link";
import { useCampus } from "@/components/campuses/campus-context";
import { campusContact } from "@/services/campuses/campus.service";
import { prayerService } from "@/services/campuses/campus.data";
export function PrayerServiceNotice() {
  const { campus } = useCampus();
  const contact = campusContact(campus);
  return (
    <section id="culto-especial" className="ed-band prayer-service-notice">
      <SectionTransition />
      <div>
        <p className="px-eyebrow">CULTO ESPECIAL DE TERÇA-FEIRA</p>
        <h2>
          <em>{prayerService.title}</em>
        </h2>
      </div>
      <div>
        <p>Terça-feira · consulte sua unidade.</p>
        <p>
          O campus e o horário deste culto especial ainda precisam de
          confirmação. Ele não faz parte da trilha de escolas.
        </p>
        {contact && (
          <Link
            href={contact}
            target="_blank"
            rel="noopener noreferrer"
            className="px-text-link"
          >
            Consultar {campus.shortName}
            <span aria-hidden="true">↗</span>
          </Link>
        )}
      </div>
    </section>
  );
}
