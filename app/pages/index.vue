<script setup lang="ts">
import Swal from 'sweetalert2'
import 'sweetalert2/dist/sweetalert2.min.css'

import camisetaUrl from '~/assets/images/camiseta.png'
import balonUrl from '~/assets/images/balon.png'
import pastelUrl from '~/assets/images/pastel.png'
import avatarUrl from '~/assets/images/avatar.png'

import { EVENT_CONFIG } from '~~/shared/constants/event'
import type { AttendanceAvailability } from '~~/shared/types/attendance'

const childName = EVENT_CONFIG.childName || 'Campeón'
const eventDate = EVENT_CONFIG.eventDate
const eventHour = EVENT_CONFIG.eventHour
const eventLocation = EVENT_CONFIG.location
const eventLocationUrl = EVENT_CONFIG.locationUrl
const photoUrl = avatarUrl

const { getAvailability, confirmAttendance } = useAttendance()

const showForm = ref(false)
const isSubmitting = ref(false)
const message = ref('')
const messageIsError = ref(false)

const {
  data: availability,
  pending: isLoadingAvailability,
  refresh: refreshAvailability,
} = await useAsyncData<AttendanceAvailability | null>('attendance-availability', async () => {
  try {
    return await getAvailability()
  } catch {
    return null
  }
})

const fullName = ref('')
const phone = ref('')

const submitAttendance = async () => {
  if (isSubmitting.value) return

  isSubmitting.value = true
  message.value = ''
  messageIsError.value = false

  try {
    const response = await confirmAttendance({
      fullName: fullName.value,
      phone: phone.value || undefined,
      guestsCount: 1,
    })

    message.value = response.message
    await refreshAvailability()
    fullName.value = ''

    closeAttendanceModal()
    showAttendanceAlert('¡Muchas gracias por confirmar tu asistencia! Nos encantará recibirte y celebrar juntos esta fecha tan especial. ¡Te esperamos con mucha alegría!', false)
  } catch (error: unknown) {
    messageIsError.value = true

    if (error && typeof error === 'object' && 'data' in error) {
      const responseData = (error as { data?: { statusMessage?: string; message?: string } }).data
      message.value = responseData?.statusMessage || responseData?.message || 'No se pudo confirmar la asistencia.'
    } else {
      message.value = 'No se pudo confirmar la asistencia.'
    }

    await refreshAvailability()

    closeAttendanceModal()
    showAttendanceAlert(message.value, true)
  } finally {
    isSubmitting.value = false
  }
}

const openAttendanceModal = () => {
  message.value = ''
  messageIsError.value = false
  showForm.value = true
}

const closeAttendanceModal = () => {
  showForm.value = false
}

watch(showForm, (isOpen) => {
  if (!import.meta.client) return
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onMounted(() => {
  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') closeAttendanceModal()
  }

  window.addEventListener('keydown', handleEscape)
  onBeforeUnmount(() => window.removeEventListener('keydown', handleEscape))
})

useHead({
  title: `Cumpleaños de ${childName}`,
  meta: [{ name: 'description', content: `Acompáñanos a celebrar los ${EVENT_CONFIG.childAge} años de ${childName}` }],
  link: [{ rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;1,400&display=swap' }],
})

const showAttendanceAlert = (text: string, isError = false) => {
  void Swal.fire({
    icon: isError ? 'error' : 'success',
    title: isError ? 'No se pudo confirmar' : '¡Asistencia confirmada!',
    text,
    confirmButtonText: 'Aceptar',
    confirmButtonColor: '#e5c158',
    background: '#071a42',
    color: '#ffffff',
    customClass: {
      popup: 'attendance-swal-popup',
      title: 'attendance-swal-title',
      htmlContainer: 'attendance-swal-text',
      confirmButton: 'attendance-swal-button',
    },
  })
}
</script>

<template>
  <main v-if="false" class="birthday-page">
    <section class="invitation-card" aria-label="Invitación de cumpleaños">
      <div class="art-frame">
        <svg
          class="birthday-art"
          viewBox="0 0 760 1320"
          role="img"
          aria-labelledby="artTitle artDescription"
        >
          <title id="artTitle">Invitación de cumpleaños de Mathias</title>
          <desc id="artDescription">Fiesta Messi temática con estadio, camiseta número 10 y datos del evento.</desc>

          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#172f60" />
              <stop offset="0.55" stop-color="#07509a" />
              <stop offset="1" stop-color="#0b77a9" />
            </linearGradient>
            <linearGradient id="pitch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#6bc76c" />
              <stop offset="1" stop-color="#23884b" />
            </linearGradient>
            <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fff4a3" />
              <stop offset="0.45" stop-color="#ffc83d" />
              <stop offset="1" stop-color="#9e5a10" />
            </linearGradient>
            <linearGradient id="jersey" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stop-color="#eefaff" />
              <stop offset="0.18" stop-color="#74c4ef" />
              <stop offset="0.31" stop-color="#effbff" />
              <stop offset="0.48" stop-color="#72bee8" />
              <stop offset="0.62" stop-color="#f7fcff" />
              <stop offset="0.82" stop-color="#70bbe8" />
              <stop offset="1" stop-color="#eefaff" />
            </linearGradient>
            <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#031a3d" flood-opacity="0.55" />
            </filter>
            <filter id="goldShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="5" dy="6" stdDeviation="2" flood-color="#4d2c08" flood-opacity="0.75" />
            </filter>
            <clipPath id="jerseyClip">
              <path d="M270 552 L318 526 L356 545 Q380 558 404 545 L442 526 L490 552 L450 622 L438 620 L438 790 L322 790 L322 620 L310 622 Z" />
            </clipPath>
          </defs>

          <!-- Estadio -->
          <rect width="760" height="1320" rx="16" fill="url(#sky)" />
          <ellipse cx="380" cy="770" rx="430" ry="170" fill="#4a9fe1" opacity=".28" />

          <!-- Reflectores -->
          <g opacity=".95">
            <circle cx="80" cy="495" r="58" fill="#dff5ff" opacity=".18" />
            <circle cx="680" cy="495" r="58" fill="#dff5ff" opacity=".18" />
            <g fill="#fff">
              <circle cx="64" cy="482" r="8" /><circle cx="86" cy="486" r="8" /><circle cx="108" cy="490" r="8" /><circle cx="130" cy="494" r="8" />
              <circle cx="630" cy="494" r="8" /><circle cx="652" cy="490" r="8" /><circle cx="674" cy="486" r="8" /><circle cx="696" cy="482" r="8" />
            </g>
          </g>

          <!-- Gradas y hinchas -->
          <path d="M0 630 Q380 575 760 630 L760 860 L0 860 Z" fill="#082c55" opacity=".88" />
          <g fill="#e9f7ff" opacity=".82">
            <circle cx="42" cy="690" r="7" /><circle cx="72" cy="682" r="7" /><circle cx="105" cy="690" r="7" /><circle cx="140" cy="676" r="7" /><circle cx="178" cy="684" r="7" />
            <circle cx="582" cy="684" r="7" /><circle cx="620" cy="676" r="7" /><circle cx="660" cy="690" r="7" /><circle cx="695" cy="682" r="7" /><circle cx="724" cy="690" r="7" />
          </g>
          <g fill="#86bff0" opacity=".9">
            <circle cx="58" cy="735" r="9" /><circle cx="92" cy="724" r="9" /><circle cx="126" cy="738" r="9" /><circle cx="634" cy="738" r="9" /><circle cx="668" cy="724" r="9" /><circle cx="702" cy="735" r="9" />
          </g>

          <!-- Cancha -->
          <path d="M0 820 Q380 780 760 820 L760 1320 L0 1320 Z" fill="url(#pitch)" />
          <g opacity=".16" fill="#fff">
            <path d="M0 840 L100 834 L100 1320 L0 1320 Z" />
            <path d="M200 827 L300 820 L300 1320 L200 1320 Z" />
            <path d="M400 820 L500 827 L500 1320 L400 1320 Z" />
            <path d="M600 834 L760 840 L760 1320 L600 1320 Z" />
          </g>
          <ellipse cx="380" cy="1240" rx="300" ry="42" fill="#fff" opacity=".12" />

          <!-- Confeti -->
          <g fill="#ffd64d">
            <circle cx="45" cy="180" r="5" /><circle cx="685" cy="230" r="5" /><circle cx="96" cy="535" r="5" /><circle cx="652" cy="548" r="5" /><circle cx="210" cy="50" r="5" /><circle cx="560" cy="48" r="5" />
          </g>
          <g fill="#4dd5ff"><rect x="120" y="220" width="8" height="22" rx="4" transform="rotate(28 124 231)" /><rect x="640" y="140" width="8" height="22" rx="4" transform="rotate(-32 644 151)" /><rect x="520" y="260" width="8" height="20" rx="4" transform="rotate(24 524 270)" /></g>
          <g fill="#f4a6df"><rect x="72" y="330" width="9" height="22" rx="4" transform="rotate(-20 76 341)" /><rect x="605" y="360" width="9" height="22" rx="4" transform="rotate(35 609 371)" /><rect x="160" y="100" width="9" height="22" rx="4" transform="rotate(45 164 111)" /></g>

          <!-- Título superior -->
          <g filter="url(#goldShadow)" text-anchor="middle">
            <text x="380" y="92" fill="#ffffff" font-family="Georgia, serif" font-size="31" font-weight="900">
              <tspan x="380">12 años de aventuras, miles de</tspan>
              <tspan x="380" dy="38">recuerdos y</tspan>
              <tspan x="380" dy="38">una nueva etapa por comenzar.</tspan>
            </text>
            <text x="380" y="218" fill="#ffffff" font-family="Georgia, serif" font-size="25" font-weight="900">
              <tspan x="380">¡La infancia se despide, pero las aventuras</tspan>
              <tspan x="380" dy="31">apenas comienzan!</tspan>
            </text>
          </g>

          <!-- Texto central -->
          <g text-anchor="middle">
            <text x="380" y="292" fill="#fff" font-family="Arial, sans-serif" font-size="17">
              <tspan x="380">Hoy celebramos mis 12 años, una edad llena de sueños, aventuras y nuevas</tspan>
              <tspan x="380" dy="23">experiencias. Esta será una fiesta muy especial, porque dejo mi etapa de niño</tspan>
              <tspan x="380" dy="23">para darle la bienvenida a una nueva aventura: ¡la adolescencia!</tspan>
            </text>
            <text x="380" y="374" fill="#fff" font-family="Arial, sans-serif" font-size="17">
              <tspan x="380">Quiero compartir este momento tan importante con las personas</tspan>
              <tspan x="380" dy="23">que hacen mis días más felices.</tspan>
            </text>
          </g>

          <!-- Nombre dorado -->
          <text
            x="380"
            y="480"
            fill="url(#gold)"
            stroke="#7a4314"
            stroke-width="2"
            paint-order="stroke"
            text-anchor="middle"
            font-family="Georgia, serif"
            font-size="92"
            font-weight="900"
            font-style="italic"
            filter="url(#goldShadow)"
          >{{ childName }}</text>

          <!-- Camiseta PNG -->
          <image
            :href="camisetaUrl"
            x="252"
            y="500"
            width="256"
            height="290"
            preserveAspectRatio="xMidYMid meet"
            filter="url(#shadow)"
          />

          <!-- Bandera Argentina -->
          <g transform="translate(180 722) rotate(-12)">
            <path d="M0 32 L58 32 L48 82 L10 82 Z" fill="#dcefff" stroke="#183d70" stroke-width="4" />
            <rect x="3" y="38" width="52" height="14" fill="#78bde8" /><rect x="3" y="62" width="52" height="14" fill="#78bde8" />
            <circle cx="29" cy="57" r="7" fill="#f6c84a" />
          </g>

          <!-- Balón PNG -->
          <image
            :href="balonUrl"
            x="462"
            y="640"
            width="190"
            height="190"
            preserveAspectRatio="xMidYMid meet"
            filter="url(#shadow)"
          />

          <!-- Pastel PNG -->
          <image
            :href="pastelUrl"
            x="140"
            y="790"
            width="180"
            height="180"
            preserveAspectRatio="xMidYMid meet"
            filter="url(#shadow)"
          />
        </svg>

        <img
          class="birthday-photo"
          :src="EVENT_CONFIG.photoUrl"
          :alt="`Foto de ${childName}`"
        />

        <div class="event-panel-html">
          <div class="event-line">
            <span class="event-icon" aria-hidden="true">▦</span>
            <strong>{{ EVENT_CONFIG.eventDate }}</strong>
          </div>
          <div class="event-line">
            <span class="event-icon" aria-hidden="true">◷</span>
            <strong>Hora: {{ EVENT_CONFIG.eventHour }}</strong>
          </div>
          <div class="event-line">
            <span class="event-icon event-pin" aria-hidden="true">●</span>
            <strong>
              <a
                class="location-link"
                :href="eventLocationUrl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir ubicación del evento en Google Maps"
              >
                Lugar: {{ EVENT_CONFIG.location }} <span class="location-arrow" aria-hidden="true">↗</span>
              </a>
            </strong>
          </div>
        </div>
      </div>

      <div class="attendance-actions">
        <button
          type="button"
          class="confirm-button"
          :disabled="isLoadingAvailability || (availability?.available ?? 0) === 0"
          @click="openAttendanceModal"
        >
          {{ (availability?.available ?? 0) === 0 && !isLoadingAvailability ? 'Cupos agotados' : 'Confirmar asistencia' }}
        </button>
      </div>
    </section>
  </main>

  <main class="birthday-layout">
    <section class="invitation-card-new" aria-label="Invitación de cumpleaños">
      <header class="invitation-header">
        <div class="invitation-badge">⚽ ¡ESTÁS INVITADO! • MIS 12 AÑOS</div>
        <h1 class="hero-kicker">12 años de aventuras, miles de recuerdos y una nueva etapa por comenzar.</h1>

        <p class="hero-subtitle">¡La infancia se despide, pero las aventuras apenas comienzan!</p>

        <div class="message-panel">
          <span class="message-quote" aria-hidden="true">“</span>
          <p class="intro-copy">
            Hoy celebramos <span class="golden-phrase">mis 12 años</span>, una edad llena de sueños, aventuras y nuevas experiencias. Esta será una fiesta muy especial, porque dejo mi etapa de niño para darle la bienvenida a una nueva aventura: <span class="golden-phrase">¡la adolescencia!</span>
          </p>
          <p class="intro-copy">
            Quiero compartir este momento tan importante con las personas que <span class="golden-phrase">hacen mis días más felices</span>.
          </p>
        </div>

        <div class="birthday-name">{{ childName }}</div>
      </header>

      <div class="hero-stage">
        <div class="photo-slot">
          <img
            :src="photoUrl"
            :alt="`Foto de ${childName}`"
          />
        </div>

        <img class="pastel-image" :src="pastelUrl" alt="Pastel de cumpleaños" />
        <img class="shirt-image" :src="camisetaUrl" alt="Camiseta temática Messi número 10" />
        <img class="ball-image" :src="balonUrl" alt="Balón de fútbol" />
      </div>

      <p class="celebrate-title">¡Acompáñame a celebrar mis 12 años!</p>

      <div class="event-panel-new">
        <div class="event-item">
          <span aria-hidden="true">▦</span>
          <strong>{{ eventDate }}</strong>
        </div>
        <div class="event-item">
          <span aria-hidden="true">◷</span>
          <strong>Hora: {{ eventHour }}</strong>
        </div>
        <div class="event-item location-item">
          <span aria-hidden="true">●</span>
          <strong>
            <a
              class="location-link"
              :href="eventLocationUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir ubicación del evento en Google Maps"
            >
              Lugar: {{ eventLocation }} <span class="location-arrow" aria-hidden="true">↗</span>
            </a>
          </strong>
        </div>
        <div class="event-item dress-code-item">
          <span aria-hidden="true">⚽</span>
          <strong>Importante: deben ir con ropa deportiva</strong>
        </div>
      </div>

      <div class="attendance-actions">
        <button
          type="button"
          class="confirm-button"
          :disabled="isLoadingAvailability || (availability?.available ?? 0) === 0"
          @click="openAttendanceModal"
        >
          {{ (availability?.available ?? 0) === 0 && !isLoadingAvailability ? 'Cupos agotados' : 'Confirmar asistencia' }}
        </button>
      </div>
    </section>
  </main>

  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="showForm"
        class="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="attendance-modal-title"
        @mousedown.self="closeAttendanceModal"
      >
        <form class="attendance-form" @submit.prevent="submitAttendance">
          <div class="modal-header">
            <div>
              <h3 id="attendance-modal-title">Confirma tu asistencia</h3>
              <p class="modal-subtitle">Completa tus datos para reservar tu cupo.</p>
            </div>
            <button type="button" class="modal-close" aria-label="Cerrar" @click="closeAttendanceModal">×</button>
          </div>

          <label>
            Nombre completo
            <input v-model="fullName" type="text" minlength="3" maxlength="100" required placeholder="Ej. Juan Pérez" />
          </label>

          <label>
            Teléfono
            <input v-model="phone" type="tel" maxlength="30" placeholder="Ej. 099 123 4567" />
          </label>

          <button type="submit" class="submit-button" :disabled="isSubmitting">
            {{ isSubmitting ? 'Confirmando...' : 'Registrar asistencia' }}
          </button>
        </form>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
* {
  box-sizing: border-box;
}

.birthday-page {
  position: relative;
  min-height: 100vh;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 24px;
  color: #fff;
  background:
    radial-gradient(circle at 50% 78%, rgba(89, 190, 255, 0.44), transparent 20%),
    linear-gradient(180deg, #071a42 0%, #123f78 52%, #185e9a 52%, #3a7eb1 100%);
  font-family: Impact, "Arial Narrow", Inter, sans-serif;
}

.birthday-page::after {
  content: '';
  position: absolute;
  inset: 58% 0 0;
  background:
    repeating-linear-gradient(90deg, rgba(255,255,255,.08) 0 85px, transparent 85px 170px),
    linear-gradient(160deg, #3c9d54, #6ebe58);
  clip-path: polygon(0 18%, 100% 18%, 100% 100%, 0 100%);
  opacity: 0.95;
}

.invitation-card {
  position: relative;
  z-index: 2;
  width: min(760px, 100%);
  max-height: none;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: transparent;
  box-shadow: 0 28px 80px rgba(0, 6, 28, .65);
  overflow: visible;
}

.art-frame {
  position: relative;
  width: 100%;
  padding-bottom: 0;
}

.birthday-art {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 16px 16px 0 0;
}

.birthday-photo {
  position: absolute;
  z-index: 6;
  left: 50%;
  top: 33.5%;
  width: 19%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  object-fit: cover;
  border-width: 4px;
  border-style: solid;
  border-color: #f4d36a;
  border-radius: 50%;
  background: #eef8ff;
  box-shadow: 0 10px 24px rgba(2, 18, 48, 0.48);
}

.event-panel-html {
  position: relative;
  z-index: 4;
  left: auto;
  bottom: auto;
  width: 82%;
  min-height: 150px;
  margin: 18px auto 24px;
  padding: 14px 20px;
  border: 6px solid #d6b13d;
  border-radius: 18px;
  background: #f8fbff;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.28);
}

.event-line {
  min-height: 30px;
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  color: #14365e;
  text-align: left;
}

.event-line strong {
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: Georgia, serif;
  font-size: clamp(14px, 2.25vw, 21px);
  line-height: 1.18;
}

.event-icon {
  color: #e5aa27;
  font-size: clamp(14px, 2.25vw, 21px);
  text-align: center;
}

.event-pin {
  color: #ef4d48;
}

/* Nueva distribución HTML responsiva */
.birthday-layout {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  min-height: 100vh;
  padding: 0 24px;
  color: #fff;
  background:
    radial-gradient(circle at 50% 70%, rgba(82, 177, 238, .34), transparent 24%),
    linear-gradient(180deg, #071a42, #07518e 70%, #071a42);
}

.invitation-card-new {
  position: relative;
  width: min(680px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 28px;
  background:
    radial-gradient(circle at 12% 8%, rgba(255, 255, 255, 0.1) 0 2px, transparent 3px),
    radial-gradient(circle at 88% 12%, rgba(255, 255, 255, 0.1) 0 2px, transparent 3px),
    linear-gradient(180deg, #071a42 0%, #123f78 58%, #1f7a55 58%, #5aae58 100%);
  box-shadow: 0 30px 80px rgba(0, 9, 28, 0.5);
}

.invitation-header {
  width: 100%;
  min-height: 420px;
  padding: 38px 38px 12px;
  text-align: center;
}

.invitation-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  padding: 8px 14px;
  border: 1px solid rgba(229, 193, 88, 0.55);
  border-radius: 999px;
  background: rgba(229, 193, 88, 0.08);
  color: #ffe79a;
  font-family: Inter, "Segoe UI", sans-serif;
  font-size: clamp(10px, 2.5vw, 13px);
  font-weight: 800;
  letter-spacing: 0.6px;
  box-shadow: 0 8px 20px rgba(2, 18, 48, 0.18);
}

.hero-kicker {
  max-width: 580px;
  margin: 0 auto 10px;
  font-size: clamp(19px, 4.5vw, 27px);
  line-height: 1.08;
  font-weight: 900;
  text-shadow: 3px 3px 0 #071a42;
}

.invitation-header h1 {
  margin: 0 auto;
  max-width: 560px;
  font-size: clamp(15px, 3.5vw, 21px);
  line-height: 1.16;
  text-shadow: 2px 2px 0 #071a42;
}

.hero-subtitle {
  position: relative;
  max-width: 560px;
  margin: 0 auto;
  padding-bottom: 13px;
  color: #bfe8ff;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(14px, 3.2vw, 18px);
  font-style: italic;
  line-height: 1.35;
  text-shadow: 2px 2px 0 rgba(7, 26, 66, 0.7);
}

.hero-subtitle::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 92px;
  height: 1px;
  transform: translateX(-50%);
  background: linear-gradient(90deg, transparent, rgba(229, 193, 88, 0.8), transparent);
}

.message-panel {
  position: relative;
  max-width: 560px;
  margin: 18px auto 0;
  padding: 26px 24px 20px;
  border: 1px solid rgba(229, 193, 88, 0.25);
  border-radius: 18px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.09), rgba(255, 255, 255, 0.025)),
    linear-gradient(180deg, rgba(8, 55, 107, 0.32), rgba(7, 26, 66, 0.22));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

.message-quote {
  position: absolute;
  top: -12px;
  left: 18px;
  height: 44px;
  color: rgba(246, 216, 120, 0.42);
  font-family: Lora, Georgia, serif;
  font-size: 58px;
  font-weight: 600;
  line-height: 1;
}

.intro-copy {
  max-width: 520px;
  margin: 0 auto 8px;
  color: rgba(255, 255, 255, 0.88);
  font-family: Lora, Georgia, serif;
  font-size: clamp(13px, 2.8vw, 16px);
  font-style: italic;
  line-height: 1.75;
}

.intro-copy:last-child {
  margin-bottom: 0;
}

.golden-phrase {
  color: #f6d878;
  font-weight: 600;
}

.birthday-name {
  margin: 34px 0 0;
  color: #ffe79a;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(52px, 15vw, 82px);
  font-style: italic;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -4px;
  text-shadow:
    4px 4px 0 #7b4314,
    7px 7px 0 #d7a23a,
    0 12px 24px rgba(0, 9, 28, 0.42);
}

.hero-stage {
  position: relative;
  width: 100%;
  height: 290px;
  margin-top: -20px;
  background:
    radial-gradient(ellipse at 50% 80%, rgba(255, 255, 255, 0.18) 0 20%, transparent 21%),
    linear-gradient(180deg, transparent 0 72%, #62b65f 72% 100%);
}

.photo-slot {
  position: absolute;
  z-index: 4;
  left: 50%;
  top: 18px;
  width: 92px;
  height: 92px;
  transform: translateX(-50%);
  overflow: hidden;
  border: 5px solid #f4d36a;
  border-radius: 50%;
  background: #eef8ff;
  box-shadow: 0 10px 24px rgba(2, 18, 48, 0.48);
}

.photo-slot img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.shirt-image {
  position: absolute;
  z-index: 2;
  left: 50%;
  bottom: 22px;
  width: 230px;
  height: 230px;
  transform: translateX(-50%);
  object-fit: contain;
  filter: drop-shadow(0 12px 12px rgba(0, 0, 0, 0.32));
}

.pastel-image {
  position: absolute;
  z-index: 3;
  left: 21%;
  bottom: 18px;
  width: 120px;
  height: 120px;
  object-fit: contain;
  filter: drop-shadow(0 8px 8px rgba(0, 0, 0, 0.28));
}

.ball-image {
  position: absolute;
  z-index: 3;
  right: 18%;
  bottom: 24px;
  width: 118px;
  height: 118px;
  object-fit: contain;
  filter: drop-shadow(0 8px 8px rgba(0, 0, 0, 0.28));
}

.celebrate-title {
  width: 100%;
  margin: 8px 0 14px;
  text-align: center;
  font-size: clamp(20px, 5vw, 30px);
  font-weight: 900;
  text-shadow: 3px 3px 0 #09265a;
}

.event-panel-new {
  width: calc(100% - 76px);
  display: grid;
  gap: 8px;
  margin: 0 38px 28px;
  padding: 18px 22px;
  border: 5px solid #d6b13d;
  border-radius: 18px;
  background: #f8fbff;
  color: #14365e;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.28);
}

.event-item {
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr);
  align-items: center;
  gap: 8px;
  text-align: left;
}

.event-item span {
  color: #d99f2f;
  text-align: center;
  font-size: 20px;
}

.event-item strong {
  font-size: clamp(15px, 3vw, 21px);
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.location-link {
  display: inline;
  color: #14365e;
  text-decoration: none;
  border-bottom: 1px solid rgba(217, 159, 47, 0.55);
  transition: color 0.18s ease, border-color 0.18s ease;
}

.location-link:hover,
.location-link:focus-visible {
  color: #9a6814;
  border-bottom-color: #d99f2f;
  outline: none;
}

.location-arrow {
  display: inline-block;
  margin-left: 4px;
  color: #d99f2f;
  font-size: 0.85em;
  transition: transform 0.18s ease;
}

.location-link:hover .location-arrow,
.location-link:focus-visible .location-arrow {
  transform: translate(2px, -2px);
}

.attendance-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 38px 34px;
  background: #5aae58;
}

.attendance-actions .confirm-button {
  margin-top: 12px;
}

.confirm-button,
.submit-button {
  min-width: 240px;
  padding: 14px 22px;
  border: 0;
  border-radius: 999px;
  color: #08244a;
  background: linear-gradient(135deg, #fff3a8, #8fd3ff);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.22);
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 900;
  cursor: pointer;
}

.confirm-button:disabled,
.submit-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.availability {
  min-height: 20px;
  margin: 12px 0 0;
  color: #dff4ff;
  font-family: Inter, "Segoe UI", sans-serif;
  font-size: 14px;
}

.attendance-form {
  width: min(480px, 100%);
  max-height: calc(100vh - 40px);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 0;
  padding: 24px;
  border: 1px solid rgba(229, 193, 88, 0.72);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(8, 38, 86, 0.98), rgba(7, 26, 66, 0.98));
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.48);
  gap: 10px;
}

.modal-backdrop {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(3, 12, 34, 0.78);
  backdrop-filter: blur(8px);
  color: #fff;
  font-family: Inter, "Segoe UI", sans-serif;
}

.attendance-form {
  box-sizing: border-box;
  position: relative;
  color: #fff;
  font-family: Inter, "Segoe UI", sans-serif;
}

.modal-header {
  position: relative;
  align-items: flex-start;
  padding-right: 42px;
}

.modal-header h3 {
  font-family: Inter, "Segoe UI", sans-serif;
  font-size: 22px;
}

.modal-subtitle {
  margin: 6px 0 0;
  color: rgba(223, 244, 255, 0.78);
  font-family: Inter, "Segoe UI", sans-serif;
  font-size: 13px;
}

.modal-close {
  position: absolute;
  top: 0;
  right: 0;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  min-width: 36px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: rgba(255, 255, 255, 0.82);
  font-family: Inter, "Segoe UI", sans-serif;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease;
}

.modal-close:hover,
.modal-close:focus-visible {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  outline: none;
}

.attendance-form label {
  font-family: Inter, "Segoe UI", sans-serif;
}

.attendance-form input {
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  padding: 10px 12px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 8px;
  outline: none;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  font-family: Inter, "Segoe UI", sans-serif;
  font-size: 14px;
}

.attendance-form input:focus {
  border-color: #e5c158;
  box-shadow: 0 0 0 3px rgba(229, 193, 88, 0.16), 0 0 0 5px rgba(143, 211, 255, 0.08);
}

.attendance-form input::placeholder {
  color: rgba(255, 255, 255, 0.62);
}

.attendance-form .submit-button {
  width: 100%;
  min-width: 0;
  min-height: 46px;
  margin-top: 4px;
  font-family: Inter, "Segoe UI", sans-serif;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.fade-enter-active .attendance-form,
.fade-leave-active .attendance-form {
  transition: transform 0.2s ease;
}

.fade-enter-from .attendance-form,
.fade-leave-to .attendance-form {
  transform: translateY(12px) scale(0.98);
}

.attendance-swal-popup {
  border: 1px solid rgba(229, 193, 88, 0.72);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.48);
  font-family: Inter, "Segoe UI", sans-serif;
}

.attendance-swal-title {
  color: #ffffff;
  font-family: Inter, "Segoe UI", sans-serif;
}

.attendance-swal-text {
  color: #dff4ff;
  font-family: Inter, "Segoe UI", sans-serif;
}

.attendance-swal-button {
  min-width: 130px;
  border: 0;
  border-radius: 999px;
  color: #08244a;
  font-family: Inter, "Segoe UI", sans-serif;
  font-weight: 800;
}
</style>
