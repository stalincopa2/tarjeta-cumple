import { z } from 'zod'

export const attendanceSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(3, 'El nombre completo debe tener al menos 3 caracteres')
    .max(100, 'El nombre completo no puede exceder 100 caracteres'),

  phone: z.string().trim().max(30).optional(),

  guestsCount: z
    .number()
    .int('La cantidad de invitados debe ser un número entero')
    .min(1, 'Debe confirmar al menos 1 invitado')
    .max(10, 'Puede confirmar como máximo 10 invitados'),
})

export type AttendanceInput = z.infer<typeof attendanceSchema>