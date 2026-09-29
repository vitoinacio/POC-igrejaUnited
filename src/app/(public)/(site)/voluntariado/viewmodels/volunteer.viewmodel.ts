import { HeartHandshake, Crown, Headphones, Music2, SmilePlus, CalendarHeart } from "lucide-react";
import { volunteerTeams, volunteerSteps } from "../volunteer.data";

const icons = { HeartHandshake, Crown, Headphones, Music2, SmilePlus, CalendarHeart };

export function getVolunteerViewModel() {
  return {
    volunteerTeams: volunteerTeams.map(item => ({ ...item, icon: icons[item.icon] })),
    volunteerSteps,
  };
}
