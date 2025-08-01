import Image from "next/image";

import Container from "./Container";

import { SEOText } from "@/mock";

export default function SEOSection() {
  return (
    <Container>
      <section className="relative stripes font-space-grotesk flex flex-col sm:justify-end flex-row gap-14 md:gap-[86px] pt-40 pb-16 2xl:py-[104px] -mt-24">
        <div className="w-full xl:mt-[128px] xl:mb-[294px] max-w-[360px] sm:max-w-[640px] z-30">
          <ul className="grid sm:grid-cols-2 gap-8 md:gap-20">
            {SEOText.map((text, index) => (
              <li className="flex flex-col gap-4 xl:gap-6" key={`${text.title}-${index}`}>
                <div className="flex items-center gap-4">
                  <Image src={text.icon} alt="Ícone" width={24} height={24} />
                  <h3 className="font-blaakBlack text-beige text-2xl overflow-hidden line-clamp-2 text-ellipsis">
                    {text.title}
                  </h3>
                </div>
                <p className="text-base font-space-grotesk text-beige font-light">
                  {text.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <Image
          src="/images/blur.svg"
          width={0}
          height={0}
          className="absolute -left-[28rem] top-96 "
          alt="blur"
        />
        <div className="hidden xl:block absolute z-20 -left-[440px] -bottom-36 w-[890px] h-[890px] rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,_#E0DCC7_0%,_#10110E_100%)] blur-[96px]"></div>
      </section>
    </Container>
  );
}
