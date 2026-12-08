import type { AttendanceAvailability } from '~~/shared/types/attendance'
import { EVENT_CONFIG } from '~~/shared/constants/event'
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (): Promise<AttendanceAvailability> => {
  const { _sum } = await prisma.guest.aggregate({
    where: { confirmed: true },
    _sum: { guestsCount: true },
  })

  const occupied = _sum.guestsCount ?? 0

  return {
    maxGuests: EVENT_CONFIG.maxGuests,
    occupied,
    available: Math.max(EVENT_CONFIG.maxGuests - occupied, 0),
  }
})
