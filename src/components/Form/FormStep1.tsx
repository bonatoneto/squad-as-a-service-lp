import { useFormContext } from "react-hook-form";

import Button from "../Buttons/Button";
import Container from "../Container";
import Logo from "../Logo";
import { FormStepProps } from "./type";

export default function FormStep1({ toggleStep, currentStep }: FormStepProps) {
  const { trigger } = useFormContext();

  const handleNext = async (
    event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLElement>,
  ) => {
    event.preventDefault();
    const isValid = await trigger();

    if (isValid) {
      toggleStep(currentStep + 1);
    }
  };

  return (
    <section className="h-screen bg-dark-gray py-10" tabIndex={0} onKeyDown={(e) => handleNext(e)}>
      <Container>
        <Logo isTitle={false} />
        <div className="flex flex-col h-[83dvh] justify-center w-full max-w-[886px] mx-auto font-space-grotesk text-beige">
          <h2 className="text-[40px] leading-[56px] md:text-[112px] md:leading-none">
            Vamos montar seu time juntos?
          </h2>
          <p className="w-full max-w-[776px] text-xl md:text-[32px] leading-[40px] mt-14">
            Esse é o primeiro passo dessa jornada incrível! É rapidinho, leva menos de 1 minuto.
          </p>
          <div className="max-w-96 mt-20">
            <Button type="button" onClick={(event) => handleNext(event)}>
              Começar agora
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
