import { UsersRound, School, HeartHandshake, MapPin } from "lucide-react";
import { quickLinks, schoolCards, weeklyEvents } from "../home.data";

const icons = { UsersRound, School, HeartHandshake, MapPin };

export function getHomeViewModel() {
  return {
    quickLinks: quickLinks.map(item => ({ ...item, icon: icons[item.icon] })),
    schoolCards,
    weeklyEvents,
  };
}
