import { useFormContext } from "react-hook-form";

import { Input } from "@/components/Inputs/Input";

import FormContent from "./FormContent";
import { FormStepProps } from "./type";

export default function FormStep5({ currentStep, toggleStep }: FormStepProps) {
  const { register } = useFormContext();

  return (
    <FormContent currentStep={currentStep} toggleStep={toggleStep}>
      <Input
        currentStep={currentStep}
        id="company"
        label="Qual é o nome da sua empresa?"
        placeholder="Digite o nome da empresa"
        type="text"
        {...register("company")}
      />
    </FormContent>
  );
}
