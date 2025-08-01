import Image from "next/image";
import type { HTMLProps } from "react";

type ArrowButtonProps = {
  arrowDirection: "left" | "right";
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>;
  handleKeyPress?: (event: React.KeyboardEvent<HTMLButtonElement>) => void | Promise<void>;
} & HTMLProps<HTMLButtonElement>;

export const ArrowButton = ({ arrowDirection, onClick }: ArrowButtonProps) => {
  return (
    <button
      type="submit"
      className="font-tertiary text-2xl text-beige flex items-center gap-2 cursor-pointer"
      onClick={onClick}
    >
      {arrowDirection === "right" && "Avançar"}
      <Image
        className={`${arrowDirection === "left" && "rotate-180"}`}
        src="/assets/arrow-icon.svg"
        alt="Ícone de seta para avançar ou retroceder passos do formulário"
        width={13}
        height={21}
      />
      {arrowDirection === "left" && "Voltar"}
    </button>
  );
};
