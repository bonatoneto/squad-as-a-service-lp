"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";

import Container from "./Container";

import { useUserDevice } from "@/hooks/useUserDevice";

export default function Clients() {
  const { isMobile } = useUserDevice();

  return (
    <>
      <section className="w-full" id="metodo">
        <Container>
          <div className="relative w-full stripes pt-[104px] pb-14 xl:pb-[480px] font-space-grotesk text-beige">
            <h2 className="text-[40px] leading-[56px] md:text-[64px] md:leading-[72px] font-light max-w-[700px]">
              Vamos ajudar você com seu time pronto para qualquer desafio
            </h2>
            <p className="xl:absolute right-0 mt-14 xl:mt-0 text-base text-beige font-light max-w-[472px]">
              Adotamos uma métrica interna que garante que o tempo estimado para cada tarefa é
              sempre inferior ao número de horas trabalhadas. Isso nos permite realizar entregas
              frequentes com alta eficiência, otimizando recursos de maneira controlada e
              sustentável.
            </p>
          </div>
        </Container>
        <div className="relative top-14 xl:top-28 z-30 rotate-[8deg] xl:rotate-[8deg]">
          <Marquee
            className="flex gap-3 md:gap-6 min-w-full p-2 md:py-4 md:px-2 bg-[#090909] border-y border-[#1F1F1F]"
            direction="right"
          >
            <p className="flex w-full md:w-[225vw] text-center justify-between gap-3 md:gap-6 overflow-hidden text-beige text-xl md:text-3xl font-space-grotesk font-light whitespace-nowrap">
              <span>
                Você precisa de{" "}
                <b className="!font-space-grotesk font-bold">backlinks de alta autoridade</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                Você precisa de um site{" "}
                <b className="!font-space-grotesk font-bold">extremamente rápido</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                <b className="!font-space-grotesk font-bold">Sua equipe de Design</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                sua equipe <b>Obra</b> para{" "}
                <b className="!font-space-grotesk font-bold">seu produto</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                <b className="!font-space-grotesk font-bold">
                  Sua equipe <b>Obra</b> para{" "}
                  <b className="!font-space-grotesk font-bold">seu marketing</b>
                </b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
            </p>
          </Marquee>
        </div>
        <div className="relative top-0 xl:-top-12 z-30 -rotate-[8deg] xl:-rotate-[8deg]">
          <Marquee className="flex gap-3 md:gap-6 min-w-full p-2 md:py-4 md:px-2 bg-[#090909] border-y border-[#1F1F1F] text-beige">
            <p className="flex w-full md:w-[200vw] justify-between gap-3 md:gap-6 overflow-hidden text-xl md:text-3xl font-space-grotesk font-light whitespace-nowrap">
              <span>
                seu site está precisando de uma <b>Obra</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                <b className="!font-space-grotesk font-bold">backlinks de alta autoridade</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                <b className="!font-space-grotesk font-bold">sua equipe de estratégia digital</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                <b className="!font-space-grotesk font-bold">
                  sua equipe de contúdo-chave de alto valor
                </b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                Você precisa de um{" "}
                <b className="!font-space-grotesk font-bold">site extremamente rápido</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
              <span>
                <b className="!font-space-grotesk font-bold">sua equipe de estratégia digital</b>
              </span>
              <Image
                src="/assets/marquee-icon.svg"
                alt="Ícone da Obra"
                width={isMobile ? 36 : 59}
                height={isMobile ? 14 : 24}
              />
            </p>
          </Marquee>
        </div>
        <Container>
          <div className="relative stripes h-16 w-full bottom-24"></div>
        </Container>
      </section>
    </>
  );
}
