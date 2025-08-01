import React from "react";

import { formSchema } from "./schema";

import { z } from "zod";

export interface FormStepProps {
  toggleStep: (index: number, event?: React.FormEvent<HTMLFormElement>) => void;
  currentStep: number;
  children?: React.ReactNode;
}

export type FormValues = z.infer<typeof formSchema>;
