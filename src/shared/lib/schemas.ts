import { z } from "zod"

export const contactSchema = z.object({
  fullName: z.string().min(3, "Минимум 3 символа"),
  email: z.string().email("Некорректный email"),
  tel: z
    .string()
    .min(6, "Слишком короткий номер")
    .regex(/^[+0-9()\-\s]+$/, "Недопустимый формат"),
})

export type ContactSchema = z.infer<typeof contactSchema>
