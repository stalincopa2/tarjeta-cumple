import { Theme } from '../enums/theme'

export interface EventConfig {
  childName: string
  childAge: number
  theme: Theme
  maxGuests: number
  eventDate: string
  eventHour: string
  location: string
  locationUrl: string
  contactPhone: string
  introText: string
  messageText: string
  photoUrl: string
}

export const EVENT_CONFIG: Readonly<EventConfig> = {
  childName: 'Mathias',

  childAge: 12,

  theme: Theme.MESSI,

  maxGuests: 50,

  eventDate: 'Domingo 13 de diciembre',

  eventHour: '2:30 PM',

  location: 'Pedro V Maldonado, 24 de Mayo y de los Dichucela.',

  locationUrl: 'https://maps.app.goo.gl/qcpCWWBF6yG7rjA79',

  contactPhone: '',

  introText:
    'Hoy celebramos mis 12 años, una edad llena de sueños, aventuras y nuevas experiencias. Esta será una fiesta muy especial, porque dejo mi etapa de niño para darle la bienvenida a una nueva aventura: ¡la adolescencia!',

  messageText:
    'Quiero compartir este momento tan importante con las personas que hacen mis días más felices.',

  photoUrl: '/birthday-child.svg',
}