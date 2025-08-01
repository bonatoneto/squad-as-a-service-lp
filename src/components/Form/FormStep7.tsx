import { useFormContext } from "react-hook-form";

import { Input } from "@/components/Inputs/Input";

import FormContent from "./FormContent";
import { FormStepProps } from "./type";

export default function FormStep7({ currentStep, toggleStep }: FormStepProps) {
  const { register } = useFormContext();

  return (
    <FormContent currentStep={currentStep} toggleStep={toggleStep}>
      <Input
        id="objective"
        currentStep={currentStep}
        label="Qual seu principal objetivo"
        placeholder="Gerar leads, Aumentar as vendas orgânicas, gastar menos com mídia paga..."
        type="text"
        {...register("objective")}
      />
    </FormContent>
  );
}
