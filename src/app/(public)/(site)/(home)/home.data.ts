import type {
  FeaturedLocation,
  JourneyStep,
  LifeMoment,
  StartLink,
  UpcomingEvent,
} from "./home.types";

export const startLinks = [
  { intent: "Quero me conectar", title: "UGroups", description: "Vida em comunidade", href: "/ugroups", icon: "UsersRound" },
  { intent: "Quero crescer", title: "Escolas", description: "Cresça na sua fé", href: "/escolas", icon: "BookOpen" },
  { intent: "Quero servir", title: "Voluntariado", description: "Sirva com propósito", href: "/voluntariado", icon: "HeartHandshake" },
] as const satisfies readonly StartLink[];

export const journeySteps = [
  { number: "01", title: "Primeiros Passos", description: "Conheça Jesus, a igreja e seus próximos passos.", image: "/images/church-building.jpg", imageAlt: "Entrada da United Andaraí" },
  { number: "02", title: "Escola United", description: "Aprofunde os fundamentos da fé.", image: "/images/bible-study.jpg", imageAlt: "Estudo da Bíblia" },
  { number: "03", title: "Escola de Ministério", description: "Desenvolva seu chamado para servir.", image: "/images/volunteer-team.jpg", imageAlt: "Pessoa da equipe United acolhendo alguém" },
] as const satisfies readonly JourneyStep[];

export const lifeMoments = [
  { title: "UGroups", description: "Comunhão durante a semana", image: "/images/community-home.jpg", href: "/ugroups" },
  { title: "Cultos", description: "Juntos na presença de Deus", image: "/images/worship.jpg", href: "/eventos" },
  { title: "Servir", description: "Há lugar para seus dons", image: "/images/volunteer-team.jpg", href: "/voluntariado" },
  { title: "Escolas", description: "Crescendo na Palavra", image: "/images/bible-study.jpg", href: "/escolas" },
] as const satisfies readonly LifeMoment[];

// Os dados disponíveis descrevem encontros recorrentes, sem datas de calendário.
export const upcomingEvents = [
  { when: "Quinta · 20h", title: "Série mensal", description: "Ensino, Palavra e vida prática para caminhar com Jesus." },
  { when: "Sábado · 19h", title: "Encontro de Jovens", description: "Comunhão, adoração e novas amizades." },
  { when: "Domingo · 17h30", title: "Café com Novos", description: "Um tempo leve para conhecer pessoas e a casa." },
] as const satisfies readonly UpcomingEvent[];

export const featuredLocations = [
  { name: "United Andaraí", region: "Rio de Janeiro — RJ", image: "/images/church-building.jpg", imageAlt: "Fachada da United Andaraí" },
  { name: "United Barra da Tijuca", region: "Rio de Janeiro — RJ", image: "/images/hero-units.jpg", imageAlt: "Fachada de uma unidade United" },
  { name: "United Caxias", region: "Duque de Caxias — RJ", image: "/images/church-building.jpg", imageAlt: "Fachada de uma unidade United" },
] as const satisfies readonly FeaturedLocation[];
