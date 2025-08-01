import { useFormContext } from "react-hook-form";

import { Input } from "@/components/Inputs/Input";

import FormContent from "./FormContent";
import { FormStepProps } from "./type";

import { normalizePhoneNumber } from "@/utils/mask";

export default function FormStep4({ toggleStep, currentStep }: FormStepProps) {
  const { register, setValue } = useFormContext();
  const label = "E o seu WhatsApp, consegue nos informar?";

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const maskedPhone = normalizePhoneNumber(e.target.value);
    setValue("phone", maskedPhone);
  };

  return (
    <FormContent toggleStep={toggleStep} currentStep={currentStep}>
      <Input
        id="phone"
        label={label}
        placeholder="Digite seu número"
        type="tel"
        currentStep={currentStep}
        {...register("phone", {
          onChange: handlePhoneChange,
        })}
      />
    </FormContent>
  );
}
