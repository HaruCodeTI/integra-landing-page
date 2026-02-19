import { z } from "zod";

const brPhoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;

export const leadSchema = z.object({
  name: z
    .string()
    .min(2, "Nome deve ter pelo menos 2 caracteres")
    .max(100, "Nome muito longo"),
  email: z.string().email("E-mail inválido"),
  phone: z
    .string()
    .regex(brPhoneRegex, "Telefone inválido. Use o formato (11) 99999-9999"),
  company: z
    .string()
    .min(2, "Nome da empresa deve ter pelo menos 2 caracteres")
    .max(100, "Nome da empresa muito longo"),
});

export type LeadFormData = z.infer<typeof leadSchema>;
