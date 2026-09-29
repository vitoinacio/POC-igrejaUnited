import { CalendarDays, GraduationCap, Home, UsersRound } from "lucide-react";
import { cards } from "../dashboard.data";

const icons = { CalendarDays, GraduationCap, Home, UsersRound };

export function getDashboardViewModel() {
  return { cards: cards.map(card => ({ ...card, icon: icons[card.icon] })) };
}
