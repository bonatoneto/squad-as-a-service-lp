import { useFormContext } from "react-hook-form";

import { Input } from "@/components/Inputs/Input";

import FormContent from "./FormContent";
import { FormStepProps } from "./type";

export default function FormStep8({ currentStep, toggleStep }: FormStepProps) {
  const { register } = useFormContext();

  return (
    <FormContent currentStep={currentStep} toggleStep={toggleStep}>
      <Input
        currentStep={currentStep}
        id="site-address"
        label="Se existe algum site hoje, pode nos informar o endereço?"
        placeholder="Digite a URL do site"
        type="text"
        {...register("site-address")}
      />
    </FormContent>
  );
}
