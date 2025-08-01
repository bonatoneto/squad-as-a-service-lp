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
      "Configuramos o Google Tag Manager, pixels de rastreamento, scripts de monitoramento de chamadas e vinculamos todas as métricas ao seu painel de análise. Com nossa abordagem completa, você garante um rastreamento eficaz de dados essenciais para otimizar suas estratégias digitais.",
  },
  {
    icon: "/images/card-2.png",
    title: "Selecionamos e montamos o squad ideal",
    description:
      "Realizamos uma pesquisa aprofundada de palavras-chave usando o robusto banco de dados do Ahrefs, identificando o que seus clientes pesquisam e onde. Desenvolvemos conteúdos estratégicos que colocam sua marca diretamente à frente do público-alvo.",
  },
  {
    icon: "/images/card-3.png",
    title: "Tudo operacional em semanas",
    description:
      "Nossa equipe de redatores especializados cobre até mesmo os nichos mais complexos. Produzimos conteúdos ricos, otimizados com palavras-chave, acompanhados por gráficos ou fotografias de alta qualidade. Também oferecemos serviço de fotografia personalizada, se necessário, para garantir que seu conteúdo se destaque.",
  },
  {
    icon: "/images/card-4.png",
    title: "Foco total em entregar resultado para seu negócio",
    description:
      "Tráfego sem conversão é desperdício de potencial. Mesmo a melhor estratégia de SEO precisa de páginas bem otimizadas para conversão. Criamos landing pages premiadas que geraram milhões em vendas para nossos clientes. Nossa equipe de design e desenvolvimento trabalha em sinergia para criar páginas de alta performance e funis de vendas eficazes.",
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
