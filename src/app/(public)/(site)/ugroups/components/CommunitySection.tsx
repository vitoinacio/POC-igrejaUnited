import { ugroupsStyles } from "../styles/ugroups.styles";
import { cn } from "@/lib/utils";
import { SectionTransition } from "@/components/editorial/SectionTransition";
import Image from "next/image";
export function CommunitySection() {
  return (
    <section
      className={cn(
        "ed-band ed-teal ugroups-community",
        ugroupsStyles.ugroupsCommunity,
      )}
    >
      <SectionTransition />
      <div>
        <p className="px-eyebrow">VIDA EM COMUNIDADE</p>
        <h2>
          Pessoas reais.
          <br />
          <em>Vidas conectadas.</em>
        </h2>
        <p>A amizade e o discipulado fazem parte de caminhar junto.</p>
      </div>
      <div
        className={cn(
          "ugroups-community-photo",
          ugroupsStyles.ugroupsCommunityPhoto,
        )}
      >
        <Image
          unoptimized
          src="/images/editorial-official/recreio.webp"
          alt="Pessoas da comunidade United Recreio conversando"
          fill
          sizes="(max-width:740px) 88vw, 40vw"
        />
      </div>
      <p className={cn("ugroups-editorial", ugroupsStyles.ugroupsEditorial)}>
        A vida em comunidade nos aproxima, fortalece relacionamentos e nos ajuda
        a caminhar juntos na fé.
      </p>
    </section>
  );
}
