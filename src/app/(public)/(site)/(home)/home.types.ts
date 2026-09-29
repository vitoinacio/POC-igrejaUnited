export interface StartLink {
  intent: string;
  title: string;
  description: string;
  href: string;
  icon: "UsersRound" | "BookOpen" | "HeartHandshake";
}

export interface JourneyStep {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface LifeMoment {
  title: string;
  description: string;
  image: string;
  href: string;
}

export interface UpcomingEvent {
  when: string;
  title: string;
  description: string;
}

export interface FeaturedLocation {
  name: string;
  region: string;
  image: string;
  imageAlt: string;
}
