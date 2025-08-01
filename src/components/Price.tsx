import CardPrice from "./CardPrice";
import Container from "./Container";

import { CardPriceText } from "@/mock";

export const PriceSection = () => {
  return (
    <Container scroll={true}>
      <div className="flex flex-col font-space-grotesk font-light stripes-quaternary py-16 md:py-36 text-beige">
        <h2 className="text-[40px] md:text-[64px] md:mx-1 px-4">
          Nossos <b>diferenciais</b>
        </h2>
        <p className="text-base max-w-[485px] md:mx-1 px-4">
          Gostamos de tornar nossos serviços o mais simples possível. Todos os nossos planos são
          mensais. Pague adiantado e cancele a qualquer momento, sem ressentimentos.
        </p>
        <ul className="flex gap-6 md:px-4 mt-8 md:mx-1 overflow-x-scroll scrollbar-hide">
          {CardPriceText.cards.map((card, index) => (
            <li
              key={index}
              className="w-full min-h-full first:pl-4 md:first:pl-0 last:pr-4 md:last:pr-0"
            >
              <CardPrice
                prefix={card.prefix}
                title={card.title}
                includes={card.includes}
                notIncluded={card.notIncluded}
                variant={card.variant}
              />
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
};
