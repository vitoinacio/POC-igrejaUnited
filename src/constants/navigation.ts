import type { NavigationItem } from "@/types/navigation.types";

export const navigation: readonly NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Sobre nós", href: "/sobre-nos" },
  { label: "UGroups", href: "/ugroups" },
  { label: "Escolas", href: "/escolas" },
  { label: "Voluntariado", href: "/voluntariado" },
  { label: "Agenda", href: "/eventos" },
  { label: "Unidades", href: "/unidades" },
] as const;
