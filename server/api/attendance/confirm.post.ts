import { createError, readBody } from 'h3'
import type { AttendanceRequest, AttendanceResponse } from '~~/shared/types/attendance'
import { attendanceSchema } from '~~/shared/validators/attendance'
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event): Promise<AttendanceResponse> => {
  const body = await readBody<unknown>(event)
  const result = attendanceSchema.safeParse(body)

  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Datos de asistencia inválidos',
      data: result.error.flatten().fieldErrors,
    })
  }

  const data: AttendanceRequest = result.data

  try {
    const confirmation = await prisma.guest.create({
      data: {
        fullName: data.fullName,
        phone: data.phone || null,
        guestsCount: data.guestsCount,
        confirmed: true,
      },
    })

    return {
      success: true,
      message: 'Asistencia confirmada correctamente',
      guestId: confirmation.id,
      available: 0,
    }
  } catch (error) {
    if (typeof error === 'object' && error !== null && 'statusCode' in error) {
      throw error
    }

    throw createError({
      statusCode: 500,
      statusMessage: 'No se pudo guardar la confirmación',
    })
  }
})
