import Image from "next/image";

import { CardPriceProps } from "@/mock";
import { tv } from "tailwind-variants";

export default function CardPrice({
  title,
  prefix,
  notIncluded,
  includes,
  variant,
}: CardPriceProps) {
  const cardPriceStyles = tv({
    base: "w-full min-h-full rounded-2xl md:rounded-[32px] border border-medium-gray p-6 bg-darkest",
    variants: {
      variant: {
        colored:
          "bg-[linear-gradient(214deg,_rgba(224,_220,_199,_0.25)_2.21%,_rgba(224,_220,_199,_0)_86%)]",
      },
    },
  });

  return (
    <div className={cardPriceStyles({ variant })}>
      <div className="font-space-grotesk text-beige font-light">
        <div className="flex flex-col gap-2">
          <h3 className="font-blaakBlack flex items-end text-4xl md:text-[60px] leading-[100%] py-8">
            <span className="text-sm md:text-2xl mr-1">{prefix}</span>
            {title}
          </h3>
        </div>
        <div className="border-b border-medium-gray"></div>
        <ul className="flex flex-col gap-5 py-8">
          {Array.isArray(notIncluded) && notIncluded.length >= 1 && (
            <>
              {notIncluded?.map((item, index) => (
                <li className="flex items-center gap-3" key={index}>
                  <Image src="/assets/close.svg" alt="" width={30} height={30} />
                  <p className="text-sm md:text-base">{item}</p>
                </li>
              ))}
            </>
          )}
          {Array.isArray(includes) && includes.length >= 1 && (
            <>
              {includes.map((item, index) => (
                <li className="flex items-center gap-3" key={index}>
                  <Image src="/assets/check-icon.svg" alt="" width={30} height={30} />
                  <p className="text-sm md:text-base">{item}</p>
                </li>
              ))}
            </>
          )}
        </ul>
        {/* <div className="flex justify-center">
          <CTAButton href="#form" variant="secondary">
            {cta}
          </CTAButton>
        </div> */}
      </div>
    </div>
  );
}
