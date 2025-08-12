"use client";

import React from "react";
import { FormProvider, useForm } from "react-hook-form";

import { FormValues } from "./type";

import { useStepForm } from "@/hooks/useStepForm";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";

export default function Form() {
  const { currentComponent, toggleStep, currentStep, currentSchemaValidation } = useStepForm();

  const methods = useForm<FormValues>({
    resolver: zodResolver(currentSchemaValidation),
    mode: "onSubmit",
  });

  const StepComponent = React.cloneElement(currentComponent, {
    toggleStep,
    currentStep,
    ...methods,
  });

  async function onSubmitForm() {
    toggleStep(currentStep + 1);
    const formData = methods.getValues();

    try {
      await axios.post("https://webhook-n8n.obra.ag/webhook/squad-is-service", formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmitForm)} id="form">
        {StepComponent}
      </form>
    </FormProvider>
  );
}
