import { normalizePhoneNumber } from "@/utils/mask";
import { z } from "zod";

export const step1Schema = z.object({});

export const step2Schema = z.object({
  name: z
    .string()
    .min(1, "Por favor, nos diga seu nome")
    .min(4, "Insira um nome válido! Pelo menos 4 caracteres."),
});

export const step3Schema = z.object({
  email: z
    .string()
    .min(1, "Por favor, nos informe um e-mail")
    .email("Por favor, nos diga um e-mail válido"),
});

export const step4Schema = z.object({
  phone: z
    .string()
    .min(1, "Por favor, informe um número para contato")
    .transform(normalizePhoneNumber)
    .refine((tel) => /^\(\d{2}\) \d{4,5}-\d{4}$/.test(tel), {
      message: "Número de telefone inválido",
    }),
});

export const step5Schema = z.object({
  company: z.string().min(1, "Por favor, nos diga o nome da sua empresa"),
});

export const step6Schema = z.object({
  roleOptions: z.string().min(1, "Selecione ao menos 1 opção"),
});

export const step7Schema = z.object({
  objective: z.string().min(1, "Por favor, conte-nos qual o seu objetivo"),
});

export const step8Schema = z.object({});

export const step9Schema = z.object({
  budgetOptions: z.string().min(1, "Selecione ao menos 1 opção"),
});

export const formSchema = step1Schema
  .merge(step2Schema)
  .merge(step3Schema)
  .merge(step4Schema)
  .merge(step5Schema)
  .merge(step6Schema)
  .merge(step7Schema)
  .merge(step8Schema)
  .merge(step9Schema);
