import type { AttendanceAvailability } from '~~/shared/types/attendance'
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (): Promise<AttendanceAvailability> => {
  const { _sum } = await prisma.guest.aggregate({
    where: { confirmed: true },
    _sum: { guestsCount: true },
  })

  return {
    maxGuests: _sum.guestsCount ?? 0,
    occupied: _sum.guestsCount ?? 0,
    available: Number.MAX_SAFE_INTEGER,
  }
})
