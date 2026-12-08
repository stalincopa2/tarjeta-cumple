export interface AttendanceRequest {
  fullName: string
  phone?: string
}

export interface AttendanceResponse {
  success: boolean
  message: string
}