import { z } from "zod"

export const consultaSchema = z.object({

  pet: z.string().min(1, "Selecione um pet"),

  date: z.string().min(1, "Selecione a data"),

  time: z.string().min(1, "Selecione o horário"),

  reason: z.string().optional(),

})

export type ConsultaFormData = z.infer<typeof consultaSchema>