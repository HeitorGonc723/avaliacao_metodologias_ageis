import { z } from "zod"

export const pacienteSchema = z.object({
  title: z.string().min(1, "Nome do pet é obrigatório"),
  category: z.string().min(1, "Espécie é obrigatória"),
  tutor: z.string().min(1, "Nome do tutor é obrigatório"),
  phone: z
    .string()
    .regex(/^[0-9]+$/, "Digite somente números")
    .length(11, "Número inválido"),
  problem: z.string().optional(),
})

export type PacienteFormData = z.infer<typeof pacienteSchema>