import Image from "next/image";

import Container from "@/components/Container";
import Logo from "@/components/Logo";

import { useUserDevice } from "@/hooks/useUserDevice";

export default function FormStep10() {
  const { isDesktop } = useUserDevice();

  return (
    <div className="h-screen w-full bg-dark-gray py-10">
      <Container>
        <Logo />
        <div
          className={`${isDesktop && "stripes-secondary"} h-[89dvh] border-t border-b border-[#d9d9d914] text-beige font-space-grotesk mt-6 md:mt-0 flex justify-center md:items-center flex-col`}
        >
          <div className="flex justify-center lg:items-center flex-col gap-4 lg:gap-14 mb-28">
            <div className="w-20 h-20 lg:w-32 lg:h-36">
              <Image
                className="lg:relative right-96 top-28"
                src="/assets/lights-form.svg"
                alt="imagem de luzes brilhando"
                width={121}
                height={146}
              />
            </div>
            <h3 className="w-full max-w-[40rem] text-[40px] md:text-[112px] mt-4 md:mt-0 leading-none">
              Viu só, foi rapidinho!
            </h3>
            <p className="w-full max-w-[40rem] text-xl md:text-3xl leading-[125%]">
              Agradecemos você pelo preenchimento das informações e pode relaxar que nossa equipe
              entrará em contato em breve!
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
