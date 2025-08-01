import { useFormContext } from "react-hook-form";

import { ArrowButton } from "../Buttons/ArrowButton";
import Container from "../Container";
import Logo from "../Logo";
import { FormStepProps } from "./type";

export default function FormContent({ toggleStep, currentStep, children }: FormStepProps) {
  const { trigger } = useFormContext();

  const handleNext = async (
    event: React.MouseEvent<HTMLButtonElement> | React.KeyboardEvent<HTMLDivElement>,
  ) => {
    event.preventDefault();
    const isValid = await trigger();

    if (isValid) {
      toggleStep(currentStep + 1);
    }
  };

  const handleKeyDown = async (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      await handleNext(event as React.KeyboardEvent<HTMLDivElement>);
    }
  };

  return (
    <div
      className="w-full h-dvh bg-darkest-secondary py-10 font-sora"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <Container>
        <Logo />
        <div className="flex flex-col justify-center  items-center stripes-secondary h-[89vh] border-t border-[#d9d9d914] mt-6">
          {children}
          <div className="flex justify-between w-full max-w-[40rem] mt-28">
            <ArrowButton arrowDirection="left" onClick={() => toggleStep(currentStep - 1)} />
            <ArrowButton arrowDirection="right" onClick={(event) => handleNext(event)} />
          </div>
        </div>
      </Container>
    </div>
  );
}
