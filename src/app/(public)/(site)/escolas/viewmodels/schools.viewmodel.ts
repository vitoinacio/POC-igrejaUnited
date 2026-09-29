import { Footprints, BookOpen, UsersRound } from "lucide-react";
import { schools, schoolValues, faqItems } from "../schools.data";

const icons = { Footprints, BookOpen, UsersRound };

export function getSchoolsViewModel() {
  return {
    schools,
    schoolValues: schoolValues.map(item => ({ ...item, icon: icons[item.icon] })),
    faqItems,
  };
}
