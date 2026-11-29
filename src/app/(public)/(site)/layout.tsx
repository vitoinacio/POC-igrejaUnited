import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "@/components/editorial/editorial.css";
import "@/components/campuses/campuses.css";
import "@/components/editorial/continuity.css";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="public-site">
      <a href="#conteudo-principal" className="public-skip-link">
        Pular para o conteúdo
      </a>
      <SiteHeader />
      <main id="conteudo-principal" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
