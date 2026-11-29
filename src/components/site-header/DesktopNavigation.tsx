import Link from "next/link";
import { ParticipationDropdown } from "./ParticipationDropdown";
export function DesktopNavigation({ pathname }: { pathname: string }) {
  return (
    <nav aria-label="Navegação principal" className="desktop-nav">
      {[
        ["Sobre nós", "/sobre-nos"],
        ["Unidades", "/unidades"],
      ].map(([label, href]) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
      <ParticipationDropdown pathname={pathname} />
      <Link
        href="/eventos"
        aria-current={pathname === "/eventos" ? "page" : undefined}
      >
        Agenda
      </Link>
      <Link href="/unidades" className="header-cta">
        Encontre uma unidade<span aria-hidden="true">↗</span>
      </Link>
    </nav>
  );
}
