import { Search, UsersRound, UserRoundCheck } from "lucide-react";
import { steps } from "../ugroups.data";

const icons = { Search, UsersRound, UserRoundCheck };

export function getUGroupsViewModel() {
  return { steps: steps.map(step => ({ ...step, icon: icons[step.icon] })) };
}
