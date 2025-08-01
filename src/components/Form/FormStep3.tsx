import { useFormContext } from "react-hook-form";

import { Input } from "@/components/Inputs/Input";

import FormContent from "./FormContent";
import { FormStepProps } from "./type";

export default function FormStep3({ toggleStep, currentStep }: FormStepProps) {
  const { getValues, register } = useFormContext();
  const label = `Olá, ${getValues("name")}!<br /> Qual é o seu email?`;

  return (
    <FormContent toggleStep={toggleStep} currentStep={currentStep}>
      <Input
        id="email"
        label={label}
        currentStep={currentStep}
        placeholder="Digite seu e-mail"
        type="email"
        {...register("email")}
      />
    </FormContent>
  );
}
