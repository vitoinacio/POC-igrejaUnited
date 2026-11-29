"use client";
import Link from "next/link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { participationNavigation } from "./participation-navigation";
interface MobileNavigationProps {
  pathname: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: () => void;
}
export function MobileNavigation({
  pathname,
  open,
  onOpenChange,
  onNavigate,
}: MobileNavigationProps) {
  const links = [
    ["Início", "/"],
    ["Sobre nós", "/sobre-nos"],
    ["Unidades", "/unidades"],
    ...participationNavigation.map((item) => [item.label, item.href]),
    ["Agenda", "/eventos"],
  ];
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger aria-label="Abrir menu" className="mobile-menu-trigger">
        <span aria-hidden="true">☰</span>
      </SheetTrigger>
      <SheetContent
        side="top"
        showCloseButton={false}
        className="editorial-mobile-panel"
      >
        <SheetTitle className="sr-only">Menu principal</SheetTitle>
        <SheetDescription className="sr-only">
          Conheça a United e encontre seu próximo passo.
        </SheetDescription>
        <SheetClose aria-label="Fechar menu" className="dialog-close">
          ×
        </SheetClose>
        <nav aria-label="Navegação mobile">
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
        <Link
          href="/unidades"
          className="px-btn px-btn-dark"
          onClick={onNavigate}
        >
          Encontre uma unidade<span aria-hidden="true">→</span>
        </Link>
      </SheetContent>
    </Sheet>
  );
}
