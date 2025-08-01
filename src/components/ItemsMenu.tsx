import Link from "next/link";
import { ReactNode } from "react";

export default function ItemsMenu({ children }: { children?: ReactNode }) {
  return (
    <ul className="flex items-center gap-6 lg:gap-12 xl:gap-20 font-space-grotesk w-full justify-around text-beige z-60 font-medium">
      <li className="hover:text-orange-gold transition-all ease-in-out duration-200">
        <Link href="#metodo">Método</Link>
      </li>
      <li className="hover:text-orange-gold transition-all ease-in-out duration-200">
        <Link href="#projetos">Projetos</Link>
      </li>
      <li className="hover:text-orange-gold transition-all ease-in-out duration-200">
        <Link href="#ganhos">Sobre a Obra</Link>
      </li>
      {children}
    </ul>
  );
}
