import Image from "next/image";

import { ButtonProps } from "./type";

import { tv } from "tailwind-variants";

export default function Button({ children, onClick, type, variant = "primary" }: ButtonProps) {
  const buttonStyles = tv({
    base: "w-full border-b border-medium-aquamarine py-1 font-spaceGrotesk font-normal text-2xl text-center transition-colors duration-200 ease-in-out cursor-pointer",
    variants: {
      variant: {
        primary:
          "w-fit px-14 py-3 bg-beige rounded-lg text-darkest-secondary hover:text-beige hover:bg-darkest-secondary border border-transparent hover:border-beige font-bold text-base uppercase",
        secondary: "font-tertiary text-2xl text-beige flex items-center gap-2 border-none",
      },
    },
  });

  return (
    <button className={buttonStyles({ variant })} onClick={onClick} type={type}>
      {children}
      {variant === "secondary" && (
        <Image
          src="/assets/arrow-icon.svg"
          alt="Ícone de seta para avançar ou retroceder passos do formulário"
          width={13}
          height={21}
        />
      )}
    </button>
  );
}
