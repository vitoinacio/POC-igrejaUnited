import { BookOpen, Heart, UsersRound } from "lucide-react";

export const participationNavigation = [
  {
    label: "UGroups",
    href: "/ugroups",
    description: "Encontre uma comunidade para caminhar junto.",
    Icon: UsersRound,
  },
  {
    label: "Escolas",
    href: "/escolas",
    description: "Cresça na fé e descubra seus próximos passos.",
    Icon: BookOpen,
  },
  {
    label: "Voluntariado",
    href: "/voluntariado",
    description: "Sirva com seus dons e faça parte da missão.",
    Icon: Heart,
  },
] as const;
