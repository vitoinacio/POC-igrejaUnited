import { BookOpen, UsersRound, Heart, Sprout } from "lucide-react";
import { timeline, leadership, values } from "../about.data";

const icons = { BookOpen, UsersRound, Heart, Sprout };

export function getAboutViewModel() {
  return {
    timeline,
    leadership,
    values: values.map(item => ({ ...item, icon: icons[item.icon] })),
  };
}
