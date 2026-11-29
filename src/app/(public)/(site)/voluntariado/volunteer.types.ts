export interface VolunteerTeam {
  icon:
    | "HeartHandshake"
    | "Crown"
    | "Headphones"
    | "Music2"
    | "SmilePlus"
    | "CalendarHeart"
    | "HandHeart"
    | "UsersRound"
    | "ArrowUpRight"
    | "Coffee"
    | "Palette"
    | "Sprout"
    | "ConciergeBell";
  title: string;
  text: string;
}

export interface VolunteerStep {
  number: string;
  title: string;
  text: string;
}
