import Link from "next/link";
import { SiteBrand } from "@/components/site-brand";
import { MotionToggle } from "@/components/editorial/MotionToggle";
import { church } from "@/constants/church";
export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-identity">
            <SiteBrand />
            <p>{church.motto}</p>
          </div>
          <nav aria-label="Explore">
            <h2>Explore</h2>
            <Link href="/sobre-nos">Sobre nós</Link>
            <Link href="/unidades">Unidades</Link>
            <Link href="/eventos">Agenda</Link>
          </nav>
          <nav aria-label="Faça parte">
            <h2>Faça parte</h2>
            <Link href="/ugroups">UGroups</Link>
            <Link href="/escolas">Escolas</Link>
            <Link href="/voluntariado">Voluntariado</Link>
          </nav>
          <div>
            <h2>Acompanhe</h2>
            <a href="https://www.instagram.com/igrejaunited/" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <p>Uma igreja, vários locais.</p>
          </div>
        </div>
        <div className="footer-meta">
          <p>© {new Date().getFullYear()} Igreja United.</p>
          <p>
            Imagens ilustrativas · <MotionToggle />
          </p>
          <Link href="/login" className="leaders-link">
            Área de líderes
          </Link>
        </div>
      </div>
    </footer>
  );
}
