import { CalendarDays, GraduationCap, Home, UsersRound } from "lucide-react";

export const cards = [
  {
    icon: UsersRound,
    title: "UGroups",
    text: "Acompanhe grupos, líderes e participantes.",
  },
  {
    icon: GraduationCap,
    title: "Escolas",
    text: "Turmas, inscrições e progresso.",
  },
  { icon: CalendarDays, title: "Agenda", text: "Cultos e eventos da unidade." },
  {
    icon: Home,
    title: "Unidades",
    text: "Visão das informações de cada campus.",
  },
] as const;
