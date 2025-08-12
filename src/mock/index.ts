type TextType = {
  icon: string;
  title: string;
  description: string;
};

export type CardPriceProps = {
  title: string;
  prefix: string;
  includes?: string[];
  notIncluded?: string[];
  variant?: "colored";
};

type CardPriceType = {
  cards: CardPriceProps[];
};

export const SEOText: TextType[] = [
  {
    icon: "/assets/diamond.svg",
    title: "Agilidade",
    description: "Squads operacionais em poucas semanas",
  },
  {
    icon: "/assets/square-3d.svg",
    title: "Expertise",
    description: "Só profissionais plenos e seniores, zero curva de aprendizado",
  },
  {
    icon: "/assets/ampulheta.svg",
    title: "SLA rápido",
    description: "Respostas em até 2h, demandas simples resolvidas em até 24h",
  },
  {
    icon: "/assets/bug-emoticon.svg",
    title: "Escopo flexível",
    description: "Adaptamos o time e o escopo conforme as necessidades do projeto",
  },
  {
    icon: "/assets/lights.svg",
    title: "Segurança",
    description: "Ambientes de teste e homologação dedicados, atualização sem riscos",
  },
  {
    icon: "/assets/eye.svg",
    title: "Cultura de alta performance",
    description: "Sem microgestão, com energia e produtividade garantidas",
  },
];

export const CardsListText: TextType[] = [
  {
    icon: "/images/card-1.png",
    title: "Você explica seu desafio",
    description:
      "Tudo começa aqui. Você compartilha sua visão, e nosso time de especialistas traduz seu desafio em um diagnóstico preciso, identificando a estratégia e a composição exata do Squad para acelerar seu crescimento.",
  },
  {
    icon: "/images/card-2.png",
    title: "Selecionamos e montamos o squad ideal",
    description:
      "Analisamos seu desafio e reunimos especialistas em design, desenvolvimento e marketing, criando o squad perfeito para as exigências do seu projeto. Zero improviso, 100% alinhado ao seu objetivo.",
  },
  {
    icon: "/images/card-3.png",
    title: "Tudo operacional em semanas",
    description:
      "Seu squad entra em ação em semanas. Fazemos um onboarding ágil e já criamos a primeira sprint para que seu projeto avance desde o início, sem tempo perdido",
  },
  {
    icon: "/images/card-4.png",
    title: "Foco total em entregar resultado para seu negócio",
    description:
      "Não entregamos só tarefas, entregamos valor para o seu negócio. Cada sprint é pensada para gerar impacto e aproximar seus objetivos dos resultados",
  },
];

export const CardPriceText: CardPriceType = {
  cards: [
    {
      prefix: "CLT",
      title: "Tradicional",
      notIncluded: [
        "Pagamento por salário fixo mensal",
        "30 - 40% do tempo na produtividade",
        "Gestão sob sua responsabilidade",
        "Resultados variáveis e imprevisíveis",
        "3 - 6 meses (contratação + adaptação)",
        "Encargos, benefícios, infraestrutura como custos extras",
        "Eficiência por baseline",
      ],
    },
    {
      prefix: "SQUAD",
      title: "Obra.ag",
      includes: [
        "Pagamento apenas por horas produtivas",
        "Produtividade de 90%+ do tempo",
        "Gestão é nossa responsabilidade",
        "Resultados consistentes e mensuráveis",
        "Tempo de setup de 2 - 4 semanas",
        "Custos extras incluídos no serviço",
        "Eficiência 3x superior",
      ],
      variant: "colored",
    },
  ],
};

export const FIRST_CARDS_IMG = [
  "/images/graphic-card-1/montly-limite-1.svg",
  "/images/graphic-card-1/montly-limite-2.svg",
  "/images/graphic-card-1/montly-limite-3.svg",
  "/images/graphic-card-1/montly-limite-4.svg",
];

export const SECOND_CARD_IMG = [
  "/images/graphic-card-2/graphic-speed-1.svg",
  "/images/graphic-card-2/graphic-speed-2.svg",
  "/images/graphic-card-2/graphic-speed-3.svg",
];

export const THIRD_CARD_IMG = [
  "/images/graphic-card-3/graphic-obra-1.svg",
  "/images/graphic-card-3/graphic-obra-2.svg",
  "/images/graphic-card-3/graphic-stars.svg",
  "/images/graphic-card-3/graphic-gold-stars.svg",
];

export const FOURTH_CARD_IMG = [
  "/images/graphic-card-4/graphic-strategy-1.svg",
  "/images/graphic-card-4/graphic-strategy-2.svg",
  "/images/graphic-card-4/graphic-list-1.svg",
  "/images/graphic-card-4/graphic-list-2.svg",
];
