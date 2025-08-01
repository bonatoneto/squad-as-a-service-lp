"use client";
import { useState } from "react";

import Container from "./Container";
import DynamicCard from "./DynamicCard";

import { FIRST_CARDS_IMG, FOURTH_CARD_IMG, SECOND_CARD_IMG, THIRD_CARD_IMG } from "@/mock";

export default function Graphics() {
  // const [isColoredImage, setIsColoredImage] = useState<boolean>(false);
  const [readMore, setReadMore] = useState({
    text1: false,
    text2: false,
    text3: false,
    text4: false,
  });

  const toggleReadMore = (key: "text1" | "text2" | "text3" | "text4") => {
    setReadMore((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  // useGSAP(
  //   () => {
  //     gsap.registerPlugin(ScrollTrigger);
  //     const mm = gsap.matchMedia();
  //     mm.add('(max-width: 768px)', () => {
  //       gsap.to('.card', {
  //         duration: 5,
  //         scrollTrigger: {
  //           trigger: '.card',
  //           markers: true,
  //           start: '64px 64px',
  //           end: '600px 200px',
  //           scrub: true,
  //           // onEnter: () => {
  //           //   setIsColoredImage(!isColoredImage);
  //           // },
  //           // onLeave: () => {
  //           //   setIsColoredImage(false);
  //           // },
  //           onUpdate: (self) => {
  //             const scrollDirection = self.direction;
  //             setCurrentImageIndex((prevIndex) => {
  //               if (scrollDirection > 0) {
  //                 return prevIndex < FIRST_CARDS_IMG.length - 1
  //                   ? prevIndex + 1
  //                   : 0;
  //               } else {
  //                 return prevIndex > 0
  //                   ? prevIndex - 1
  //                   : FIRST_CARDS_IMG.length - 1;
  //               }
  //             });
  //           },
  //         },
  //       });
  //     });
  //     mm.add('(min-width: 769px)', () => {
  //       gsap.to('#list', {
  //         scrollTrigger: {
  //           trigger: '.card',
  //           pin: true,
  //           start: 'top top',
  //           end: '+=100%',
  //           markers: true,
  //         },
  //       });
  //     });
  //   },
  //   { scope: '#list' },
  // );

  return (
    <Container>
      <div className="flex flex-col gap-16 stripes py-24" id="ganhos">
        <div className="flex flex-col gap-6 w-full max-w-[730px] font-space-grotesk">
          <h2 className="text-medium-aquamarine text-[40px] leading-[64px] font-extralight md:font-normal">
            Fazemos de <b>forma diferente</b> porque não somos apenas uma <b>empresa de SEO. </b>
            Somos uma <b>obra completa.</b>
          </h2>
          <p className="max-w-md text-base font-extralight md:font-bold text-beige">
            Para mostrar que somos diferentes, aqui vão algumas dicas que já podem te ajudar:
          </p>
        </div>

        <ul className="flex flex-col xl:grid grid-cols-3 gap-6" id="list">
          <li>
            <div className="card relative flex flex-col justify-between w-full h-full border border-medium-gray bg-dark-secondary rounded-2xl md:rounded-[30px]">
              <div className="font-extralight font-space-grotesk py-8 px-4 md:p-8">
                <h3 className="text-[32px] leading-10 md:font-bold text-medium-aquamarine">
                  Garanta que seu <br /> futuro seja baseado em dados
                </h3>
                <p
                  className={`mt-4 text-base text-beige md:font-bold leading-6 overflow-hidden text-ellipsis md:line-clamp-none ${
                    readMore.text1 ? "" : "line-clamp-4"
                  }`}
                >
                  Contamos com uma equipe especializada em análise de big data, e é ela quem
                  desenvolve cada campanha de SEO. Adotamos uma abordagem &quot;estratégia primeiro,
                  conteúdo depois&quot;, utilizando dados para orientar nossas decisões e
                  identificar onde seus clientes estão e o que buscam. Isso nos permite criar
                  conteúdo direcionado que atinge o público certo! Chega de acender vela pra nossa
                  senhora do SEO.
                </p>
                <span
                  className="md:hidden font-secondary text-medium-aquamarine underline cursor-pointer"
                  onClick={() => toggleReadMore("text1")}
                >
                  {readMore.text1 ? "Ler menos" : "Continuar lendo..."}
                </span>
              </div>
              {/* <Image
                src={
                  !isColoredImage
                    ? '/images/graphic-card-1/montly-limite-1.svg'
                    : '/images/graphic-card-1/montly-limite-2.svg'
                }
                alt="Imagem grafico"
                width={523}
                height={241}
                className="img rounded-b-2xl mx-auto opacity-100"
              /> */}
              <DynamicCard images={FIRST_CARDS_IMG} />
            </div>
          </li>

          <li>
            <div className="relative flex flex-col justify-between w-full h-full border border-medium-gray bg-dark-secondary rounded-2xl md:rounded-[30px]">
              <div className="font-extralight font-space-grotesk py-8 px-4 md:p-8">
                <h3 className="text-[32px] leading-10 md:font-bold text-medium-aquamarine">
                  Otimize a velocidade do seu site
                </h3>
                <p
                  className={`mt-4 text-base text-beige md:font-bold leading-6 overflow-hidden text-ellipsis md:line-clamp-none ${
                    readMore.text2 ? "" : "line-clamp-4"
                  }`}
                >
                  O Google adora sites de carregamento rápido. Tanto que há um tempo isso impacta
                  diretamente a classificação nos resultados de busca. A maioria das agências de SEO
                  confia no seu próprio “cara da TI” para implementar correções pontuais, mas essa
                  abordagem é insuficiente apenas para resolver probleminhas. Os problemões ficam
                  com quem?
                  <br />
                  <br />
                  Na Obra, web design é nossa maior especialidade. Nossa equipe de desenvolvedores
                  pode otimizar a velocidade do seu site em qualquer plataforma de CMS, incluindo
                  WordPress e sites headless.
                </p>
                <span
                  className="md:hidden font-secondary text-medium-aquamarine underline cursor-pointer"
                  onClick={() => toggleReadMore("text2")}
                >
                  {readMore.text2 ? "Ler menos" : "Continuar lendo..."}
                </span>
              </div>
              <DynamicCard
                images={SECOND_CARD_IMG}
                className="h-[219px] max-w-[259px] mx-auto -bottom-10"
              />
            </div>
          </li>

          <li>
            <div
              id="card-3"
              className="relative flex flex-col justify-between w-full h-full border border-medium-gray bg-dark-secondary rounded-2xl md:rounded-[30px]"
            >
              <div className="relative font-extralight font-space-grotesk py-8 px-4 md:p-8">
                <h3 className="text-[32px] leading-10 md:font-bold text-medium-aquamarine">
                  Trabalhe com desenvolvedores premiados
                </h3>
                <p
                  className={`mt-4 text-base text-beige md:font-bold leading-6 overflow-hidden text-ellipsis md:line-clamp-none ${
                    readMore.text3 ? "" : "line-clamp-4"
                  }`}
                >
                  O sucesso das campanhas de SEO exige um trabalho técnico robusto em diversas
                  áreas, incluindo o site, software de análise e plataformas de distribuição. Nossos
                  premiados desenvolvedores são capazes de resolver problemas de codificação
                  complexos, aprimorar sua taxa de conversão (CRO) e implementar o schema para
                  ensinar ao Google tudo sobre o seu site.
                </p>
                <span
                  className="md:hidden font-secondary text-medium-aquamarine underline cursor-pointer"
                  onClick={() => toggleReadMore("text3")}
                >
                  {readMore.text3 ? "Ler menos" : "Continuar lendo..."}
                </span>
              </div>
              <div className="flex flex-col gap-6 mb-16">
                <DynamicCard
                  images={THIRD_CARD_IMG.slice(0, 2)}
                  className="h-[142px] w-[142px] mx-auto"
                />
                <DynamicCard
                  images={THIRD_CARD_IMG.slice(2)}
                  className="h-[42px] w-[230px] mx-auto"
                />
              </div>
            </div>
          </li>

          <li className="col-span-3">
            <div className="overflow-hidden relative flex flex-col md:flex-row gap-6 justify-between w-full h-full border border-medium-gray bg-dark-secondary rounded-2xl md:rounded-[30px]">
              <div className="relative flex flex-col justify-between">
                <div className="font-space-grotesk font-extralight m-8 max-w-[660px]">
                  <h3 className="text-[32px] leading-10 md:font-bold text-medium-aquamarine">
                    Crie conteúdo relevante e compartilhável
                  </h3>
                  <p
                    className={`mt-4 text-base text-beige md:font-bold leading-6 overflow-hidden text-ellipsis md:line-clamp-none ${
                      readMore.text4 ? "" : "line-clamp-4"
                    }`}
                  >
                    O SEO contemporâneo é essencialmente RP digital. Na OBRA, superamos as
                    fronteiras entre uma agência de &ldquo;marketing de conteúdo&rdquo; e uma equipe
                    de SEO. Nos aprofundamos no seu negócio para desenvolver conteúdos ricos e
                    envolventes, incluindo postagens de blog e infográficos que atraem a atenção dos
                    veículos de mídia. Deixe nossa equipe gerenciar uma estratégia de marketing de
                    conteúdo completa, que abrange pesquisa, redação, construção de backlinks e
                    divulgação para cada novo material publicado.
                  </p>
                  <span
                    className="md:hidden font-secondary text-medium-aquamarine underline cursor-pointer"
                    onClick={() => toggleReadMore("text4")}
                  >
                    {readMore.text4 ? "Ler menos" : "Continuar lendo..."}
                  </span>
                </div>
                <div className="w-full flex justify-center relative top-4">
                  <DynamicCard
                    images={FOURTH_CARD_IMG.slice(0, 2)}
                    className="hidden lg:block h-[192px] w-[303px] "
                  />
                </div>
              </div>
              <div className="h-full flex my-auto items-center">
                <DynamicCard
                  images={FOURTH_CARD_IMG.slice(2)}
                  className="relative left-8 sm:left-0 sm:mx-auto top-16 -mt-16 md:top-0 md:mt-0 h-[290px] w-[345px]"
                />
              </div>
            </div>
          </li>
        </ul>
      </div>
    </Container>
  );
}
