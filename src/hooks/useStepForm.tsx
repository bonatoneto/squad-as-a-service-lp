"use client";

import { useState } from "react";

import FormStep1 from "@/components/Form/FormStep1";
import FormStep10 from "@/components/Form/FormStep10";
import FormStep2 from "@/components/Form/FormStep2";
import FormStep3 from "@/components/Form/FormStep3";
import FormStep4 from "@/components/Form/FormStep4";
import FormStep5 from "@/components/Form/FormStep5";
import FormStep6 from "@/components/Form/FormStep6";
import FormStep7 from "@/components/Form/FormStep7";
import FormStep8 from "@/components/Form/FormStep8";
import FormStep9 from "@/components/Form/FormStep9";
import {
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  step6Schema,
  step7Schema,
  step8Schema,
  step9Schema,
} from "@/components/Form/schema";

export function useStepForm() {
  const [currentStep, setCurrentStep] = useState(0);

  const formComponents = [
    <FormStep1 key={0} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep2 key={1} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep3 key={2} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep4 key={3} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep5 key={4} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep6 key={5} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep7 key={6} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep8 key={7} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep9 key={8} toggleStep={toggleStep} currentStep={currentStep} />,
    <FormStep10 key={9} />,
  ];

  const schemas = [
    step1Schema,
    step2Schema,
    step3Schema,
    step4Schema,
    step5Schema,
    step6Schema,
    step7Schema,
    step8Schema,
    step9Schema,
  ];

  function toggleStep(index: number, event?: React.FormEvent<HTMLFormElement>) {
    if (event) event.preventDefault();
    if (index < 0 || index >= formComponents.length) return;

    setCurrentStep(index);
  }

  const currentComponent = formComponents[currentStep];
  const currentSchemaValidation = schemas[currentStep];

  return {
    currentStep,
    currentComponent,
    toggleStep,
    formComponents,
    currentSchemaValidation,
  };
}
