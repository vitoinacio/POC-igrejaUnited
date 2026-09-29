import { BookOpen, HeartHandshake, UsersRound } from "lucide-react";
import { startLinks } from "../home.data";

const icons = { BookOpen, HeartHandshake, UsersRound };

export function getStartLinks() {
  return startLinks.map((item) => ({ ...item, Icon: icons[item.icon] }));
}
