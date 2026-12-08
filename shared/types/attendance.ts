export interface AttendanceRequest {
  fullName: string
  phone?: string
  guestsCount: number
}

export interface AttendanceResponse {
  success: boolean
  message: string
  guestId: number
  available: number
}

export interface AttendanceAvailability {
  maxGuests: number
  occupied: number
  available: number
}