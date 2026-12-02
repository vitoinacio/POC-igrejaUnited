"use client";

import { SiteBrand } from "@/components/site-brand";
import { cn } from "@/lib/utils";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileNavigation } from "./MobileNavigation";
import { useSiteNavigation } from "./hooks/use-site-navigation";

export function SiteHeader() {
  const { pathname, open, setOpen, closeMenu, scrolled } = useSiteNavigation();

  return (
    <header className="editorial-header">
      <div className={cn("nav", scrolled && "is-scrolled")}>
        <SiteBrand />
        <DesktopNavigation pathname={pathname} />
        <MobileNavigation
          pathname={pathname}
          open={open}
          onOpenChange={setOpen}
          onNavigate={closeMenu}
        />
      </div>
    </header>
  );
}
