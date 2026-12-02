import { continuityStyles } from "@/components/editorial/continuity.styles";
import { cn } from "@/lib/utils";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={cn("public-site", continuityStyles.publicSite)}>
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
