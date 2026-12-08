import { createError, readBody } from 'h3'
import type { AttendanceRequest, AttendanceResponse } from '~~/shared/types/attendance'
import { attendanceSchema } from '~~/shared/validators/attendance'
import { EVENT_CONFIG } from '~~/shared/constants/event'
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
    const confirmation = await prisma.$transaction(async (tx) => {
      const { _sum } = await tx.guest.aggregate({
        where: { confirmed: true },
        _sum: { guestsCount: true },
      })

      const occupied = _sum.guestsCount ?? 0
      const available = Math.max(EVENT_CONFIG.maxGuests - occupied, 0)

      if (data.guestsCount > available) {
        throw createError({
          statusCode: 409,
          statusMessage: 'No hay suficientes cupos disponibles',
          data: {
            available,
            requested: data.guestsCount,
          },
        })
      }

      const guest = await tx.guest.create({
        data: {
          fullName: data.fullName,
          phone: data.phone || null,
          guestsCount: data.guestsCount,
          confirmed: true,
        },
      })

      return {
        guestId: guest.id,
        available: available - data.guestsCount,
      }
    })

    return {
      success: true,
      message: 'Asistencia confirmada correctamente',
      guestId: confirmation.guestId,
      available: confirmation.available,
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
