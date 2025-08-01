"use client";

import { useState, useEffect, useRef } from "react";

import { Card } from "./Card";
import Container from "./Container";

import { CardsListText } from "@/mock";
import { tv } from "tailwind-variants";

export default function CardsList() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef<(HTMLLIElement | null)[]>([]);

  const cardTitleStyles = tv({
    base: "text-base text-beige relative",
    variants: {
      variant: {
        active:
          "font-blaakBlack before:rounded-full before:content-[''] before:absolute before:-left-7 before:-top-4 before:w-2 before:h-2 before:bg-beige before:translate-y-6",
        noActive: "font-space-grotesk",
      },
    },
  });

  useEffect(() => {
    const handleScroll = () => {
      let currentIndex = 0;

      cardsRef.current.forEach((card, index) => {
        if (card) {
          const rect = card.getBoundingClientRect();
          const isFullyVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;

          if (isFullyVisible) {
            currentIndex = index;
          } else if (rect.top < window.innerHeight && rect.bottom > 0) {
            currentIndex = index;
          }
        }
      });

      setActiveIndex(currentIndex);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Container>
      <section id="projetos" className="stripes">
        <div className="relative z-50 gap-14 font-space-grotesk font-light text-3xl md:text-[40px] text-beige md:leading-12 max-w-[556px] py-12 md:pt-28 md:pb-34">
          <h2>
            <b>Confiança é a chave.</b>
          </h2>
          <p>
            Só fazemos parcerias com pessoas em quem podemos confiar, assim como você pode confiar
            em nós
          </p>
        </div>
        <div className="relative w-full stripes xl:pt-[104px] flex justify-center xl:justify-between">
          <div className="hidden lg:block absolute h-[98.5%] xl:h-[95.8%] top-2 xl:top-29 w-[1px] bg-beige left-0 opacity-80" />
          <ul className="hidden lg:flex flex-col gap-6 h-full w-full max-w-72 px-6 sticky top-10">
            {CardsListText.map((card, index) => (
              <li key={index} className="w-full">
                <h4
                  className={cardTitleStyles({
                    variant: activeIndex === index ? "active" : "noActive",
                  })}
                >
                  {card.title}
                </h4>
              </li>
            ))}
          </ul>

          <ul className="flex flex-col gap-10">
            {CardsListText.map((card, index) => (
              <li
                key={index}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                className="card-item px-1 xl:pr-2 sticky top-10"
              >
                <Card title={card.title} description={card.description} image={card.icon} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Container>
  );
}
