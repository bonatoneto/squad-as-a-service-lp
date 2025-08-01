import { useFormContext } from "react-hook-form";

import { Input } from "@/components/Inputs/Input";

import FormContent from "./FormContent";
import { FormStepProps } from "./type";

export default function FormStep2({ toggleStep, currentStep }: FormStepProps) {
  const { register } = useFormContext();

  return (
    <FormContent toggleStep={toggleStep} currentStep={currentStep}>
      <Input
        id="name"
        label="Vamos começar pelo básico. Qual é o seu nome completo?"
        currentStep={currentStep}
        placeholder="Digite seu nome"
        type="text"
        {...register("name")}
      />
    </FormContent>
  );
}
