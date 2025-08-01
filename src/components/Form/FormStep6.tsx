/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

import { CheckBoxInput } from "@/components/Inputs/CheckBoxInput";

import FormContent from "./FormContent";
import { FormStepProps } from "./type";

export default function FormStep6({ currentStep, toggleStep }: FormStepProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const roles = ["Marketing", "Agência", "Dono(a) da empresa", "Outro"];

  useEffect(() => {
    if (!watch("roleOptions")) {
      setValue("roleOptions", "");
    }
  }, []);

  const handleCheckboxChange = (option: string) => {
    const currentValue = watch("roleOptions");

    if (currentValue === option) {
      return setValue("roleOptions", "");
    }

    return setValue("roleOptions", option);
  };

  return (
    <FormContent currentStep={currentStep} toggleStep={toggleStep}>
      <div className="flex flex-col items-center gap-8 md:gap-16">
        <div className="flex justify-center w-full max-w-96 gap-2 font-sora text-2xl md:text-[40px] leading-none text-beige">
          <span>{currentStep}. </span>
          <p>Qual o seu cargo nessa empresa?</p>
        </div>
        <div className="flex flex-col items-center">
          <ul className="flex flex-wrap justify-center gap-6 md:gap-16">
            {roles.map((role, index) => (
              <li key={index}>
                <CheckBoxInput
                  id={role}
                  label={role}
                  value={role}
                  checked={watch("roleOptions") === role}
                  onChange={() => {
                    handleCheckboxChange(role);
                  }}
                />
              </li>
            ))}
          </ul>
          {errors.roleOptions && (
            <p className="px-8 py-2 text-base md:text-2xl text-center md:text-start text-red-orange">
              {errors.roleOptions.message as string}
            </p>
          )}
        </div>
      </div>
    </FormContent>
  );
}
