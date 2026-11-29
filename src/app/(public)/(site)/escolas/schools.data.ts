import type { School, FaqItem } from "./schools.types";
export const schools: readonly School[] = [
  {
    id: "primeiros-passos",
    title: "Primeiros Passos",
    description:
      "O ponto de partida na United. Conheça a igreja e os fundamentos da fé.",
    image: "/images/editorial-official/worship.webp",
    imageAlt: "Comunidade reunida em adoração",
  },
  {
    id: "escola-united",
    title: "Escola United (EU)",
    description:
      "Aprofunde suas raízes na Palavra, na identidade da igreja e no propósito de Deus para sua vida.",
    image: "/images/united-editorial/school.webp",
    imageAlt: "Bíblia aberta, imagem ilustrativa",
  },
  {
    id: "escola-ministerio",
    title: "Escola de Ministério (EDM)",
    description:
      "Desenvolva seus dons e prepare-se para servir nas áreas de ministério da igreja.",
    image: "/images/editorial-official/placeholder.webp",
    imageAlt: "Mãos segurando credenciais de voluntários",
  },
];
export const schoolValues = [
  {
    title: "Conhecer",
    text: "Fundamentos bíblicos sólidos e práticos.",
    icon: "BookOpen",
  },
  {
    title: "Aprofundar",
    text: "Uma vida de fé e maturidade com Deus.",
    icon: "Sprout",
  },
  {
    title: "Servir",
    text: "Capacitação para viver o propósito no Reino.",
    icon: "UsersRound",
  },
] as const;
export const faqItems: readonly FaqItem[] = [
  {
    question: "Qual a sequência recomendada das escolas?",
    answer:
      "Primeiros Passos → Escola United (EU) → Escola de Ministério (EDM). Esta é uma sequência recomendada de formação.",
  },
  {
    question: "Preciso ter um pré-requisito para me inscrever?",
    answer:
      "Consulte a equipe do seu campus para conhecer os critérios da turma desejada. A sequência recomendada não cria um bloqueio automático de participação.",
  },
  {
    question: "As escolas acontecem em todas as unidades?",
    answer:
      "A disponibilidade e as datas variam conforme o campus. Veja as ofertas publicadas ou procure a equipe local.",
  },
  {
    question: "Quanto tempo dura cada escola?",
    answer:
      "A duração de cada turma será informada pela equipe da unidade. Não há duração confirmada publicada neste momento.",
  },
  {
    question: "Como e quando me inscrevo?",
    answer:
      "Escolha sua unidade e consulte as turmas disponíveis. A equipe local informa o período de inscrição e o canal autorizado.",
  },
];
