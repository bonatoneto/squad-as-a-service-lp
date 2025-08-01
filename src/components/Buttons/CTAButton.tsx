import Link from "next/link";

import { ButtonProps } from "./type";

import { tv } from "tailwind-variants";

export default function CTAButton({ href = "/", children, variant = "primary" }: ButtonProps) {
  const ctaButtonStyles = tv({
    base: "font-blaakBlack text-darkest-secondary text-center transition-colors duration-700 ease-in-out group",
    variants: {
      variant: {
        primary:
          "relative flex items-center w-full sm:w-[248px] gap-2 bg-beige sm:hover:bg-darkest-secondary sm:hover:text-orange-gold rounded-lg px-4 py-3 font-blaakBlack text-sm text-nowrap border-t border-b border-transparent sm:hover:border-t sm:hover:border-b sm:hover:border-orange-gold",
        secondary: "flex gap-2 items-center justify-center font-blaakBlack text-base md:text-2xl",
      },
    },
  });

  return (
    <Link className={ctaButtonStyles({ variant })} href={href}>
      <span className="sm:transition-transform duration-200 ease-in-out sm:group-hover:translate-x-9">
        {children}
      </span>
      {variant === "primary" && (
        <div
          className="absolute right-4 h-6 w-6 bg-[url('/assets/light-dark.svg')] sm:group-hover:bg-[url('/assets/light-gold.svg')] transition-all duration-500 ease-in-out bg-no-repeat bg-center sm:group-hover:-translate-x-48"
          role="img"
          aria-label="Ícone de luzes"
        ></div>
      )}
    </Link>
  );
}
