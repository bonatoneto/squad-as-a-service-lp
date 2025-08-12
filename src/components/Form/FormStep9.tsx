/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

import { ArrowButton } from "@/components/Buttons/ArrowButton";
import Button from "@/components/Buttons/Button";
import Container from "@/components/Container";
import { CheckBoxInput } from "@/components/Inputs/CheckBoxInput";
import Logo from "@/components/Logo";

import { FormStepProps } from "./type";

export default function FormStep9({ currentStep, toggleStep }: FormStepProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const budget = [
    "Marketing",
    "Geração de demanda",
    "SEO",
    "Desenvolvimento",
    "Performance",
    "Design (UX,UI)",
    "Gerenciamento de produto",
    "Growht",
    "Outro",
  ];

  useEffect(() => {
    if (!watch("budgetOptions")) {
      setValue("budgetOptions", "");
    }
  }, []);

  const handleCheckboxChange = (option: string) => {
    const currentValue = watch("budgetOptions");

    if (currentValue === option) {
      return setValue("budgetOptions", "");
    }

    return setValue("budgetOptions", option);
  };

  return (
    <div className="w-full h-screen bg-darkest-secondary py-10 font-tertiary">
      <Container>
        <Logo />
        <div className="flex flex-col justify-center  items-center stripes-secondary h-[89dvh] border-t border-[#d9d9d914] mt-6">
          <div className="flex flex-col items-center gap-16">
            <div className="flex justify-center w-full max-w-[667px] gap-2 font-tertiary text-2xl md:text-[40px] leading-[120%] text-beige">
              <span>{currentStep}. </span>
              <p>Seu principal desafio é para qual setor</p>
            </div>
            <div className="flex flex-col items-center w-full max-w-[1024px]">
              <ul className="w-full flex flex-wrap justify-center gap-x-16 gap-y-6">
                {budget.map((option, index) => (
                  <li className="w-full md:w-fit" key={index}>
                    <CheckBoxInput
                      id={option}
                      label={option}
                      value={option}
                      checked={watch("budgetOptions") === option}
                      onChange={() => {
                        handleCheckboxChange(option);
                      }}
                    />
                  </li>
                ))}
              </ul>
              {errors.budgetOptions && (
                <p className="px-8 py-2 text-2xl text-red-orange">
                  {errors.budgetOptions.message as string}
                </p>
              )}
            </div>
          </div>
          <div className="flex justify-between w-full max-w-[40rem] mt-28">
            <ArrowButton arrowDirection="left" onClick={() => toggleStep(currentStep - 1)} />
            <div className="max-w-96">
              <Button type="submit" variant="secondary">
                Finalizar
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
