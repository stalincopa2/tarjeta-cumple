import type {
  AttendanceRequest,
  AttendanceResponse,
  AttendanceAvailability,
} from '~~/shared/types/attendance'

export const useAttendance = () => {
  const getAvailability = (): Promise<AttendanceAvailability> => {
    return $fetch<AttendanceAvailability>('/api/attendance/availability')
  }

  const confirmAttendance = (
    request: AttendanceRequest,
  ): Promise<AttendanceResponse> => {
    return $fetch<AttendanceResponse>('/api/attendance/confirm', {
      method: 'POST',
      body: request,
    })
  }

  return {
    getAvailability,
    confirmAttendance,
  }
}
