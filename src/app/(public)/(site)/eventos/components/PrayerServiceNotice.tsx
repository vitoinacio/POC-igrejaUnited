"use client";
import { agendaStyles } from "../styles/agenda.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import Link from "next/link";
import { useCampus } from "@/shared/campuses";
import { campusContact, prayerService } from "@/shared/campuses/model";

export function PrayerServiceNotice() {
  const { campus } = useCampus();
  const contact = campusContact(campus);
  return (
    <section
      id="culto-especial"
      className={cn(
        "ed-band prayer-service-notice",
        agendaStyles.prayerServiceNotice,
      )}
    >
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
