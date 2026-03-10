import { z } from "zod";

export const piercingFormSchema = z.object({
  // Step 1 — Personal
  fullName: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  phone: z.string().min(10, "Informe um número de telefone válido"),
  email: z.string().email("Informe um e-mail válido"),
  ageConfirm: z.boolean().refine((v) => v === true, {
    message: "É necessário ter 18 anos ou mais para continuar",
  }),

  // Step 2 — Piercing
  piercingType: z.string().min(1, "Selecione um piercing"),
  firstTime: z.enum(["yes", "no"]),
  jewelryMaterial: z.string().min(1, "Selecione um material"),
  bodyArea: z.string().min(1, "Selecione a área do corpo"),

  // Step 3 — Health
  allergies: z.string(),
  skinSensitivity: z.string(),
  medications: z.string(),
  pregnancy: z.string().optional(),

  // Step 4 — Appointment
  preferredDate: z.string().min(1, "Selecione uma data"),
  preferredTime: z.string().min(1, "Selecione um horário"),
  location: z.string().optional(),
  notes: z.string(),

  // Step 5 — Consent
  termsAgree: z.boolean().refine((v) => v === true, {
    message: "É necessário aceitar os termos",
  }),
  hygieneConfirm: z.boolean().refine((v) => v === true, {
    message: "Confirme higiene e segurança",
  }),
});

export type PiercingFormValues = z.infer<typeof piercingFormSchema>;

export const stepSchemas = {
  0: piercingFormSchema.pick({
    fullName: true,
    phone: true,
    email: true,
    ageConfirm: true,
  }),
  1: piercingFormSchema.pick({
    piercingType: true,
    firstTime: true,
    jewelryMaterial: true,
    bodyArea: true,
  }),
  2: piercingFormSchema.pick({
    allergies: true,
    skinSensitivity: true,
    medications: true,
    pregnancy: true,
  }),
  3: piercingFormSchema.pick({
    preferredDate: true,
    preferredTime: true,
    location: true,
    notes: true,
  }),
  4: piercingFormSchema.pick({
    termsAgree: true,
    hygieneConfirm: true,
  }),
} as const;

export const TOTAL_STEPS = 5;
