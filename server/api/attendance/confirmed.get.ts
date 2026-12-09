import { prisma } from '../../utils/prisma'

export default defineEventHandler(async () => {
  const guests = await prisma.guest.findMany({
    where: { confirmed: true },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      fullName: true,
      phone: true,
      guestsCount: true,
      createdAt: true,
    },
  })

  return {
    guests,
    total: guests.length,
  }
})
