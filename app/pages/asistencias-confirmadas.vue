<script setup lang="ts">
interface ConfirmedGuest {
  id: number
  fullName: string
  phone: string | null
  guestsCount: number
  createdAt: string
}

interface ConfirmedResponse {
  guests: ConfirmedGuest[]
  total: number
}

const { data, pending, error, refresh } = await useFetch<ConfirmedResponse>(
  '/api/attendance/confirmed',
  { key: 'confirmed-attendance' },
)

const formatDate = (value: string) => {
  return new Intl.DateTimeFormat('es-EC', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

useHead({
  title: 'Asistencias confirmadas',
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
})
</script>

<template>
  <main class="attendance-page">
    <section class="attendance-panel">
      <header class="panel-header">
        <div>
          <p class="panel-kicker">Cumpleaños de Mathias</p>
          <h1>Asistencias confirmadas</h1>
        </div>

        <button type="button" class="refresh-button" :disabled="pending" @click="refresh()">
          {{ pending ? 'Actualizando...' : 'Actualizar' }}
        </button>
      </header>

      <p v-if="pending && !data" class="state-message">Consultando confirmaciones...</p>
      <p v-else-if="error" class="state-message error">No se pudieron cargar las confirmaciones.</p>

      <template v-else-if="data">
        <div class="total-card">
          <span>Confirmaciones registradas</span>
          <strong>{{ data.total }}</strong>
        </div>

        <div v-if="data.guests.length" class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Nombre completo</th>
                <th>Teléfono</th>
                <th>Personas</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(guest, index) in data.guests" :key="guest.id">
                <td data-label="#">{{ index + 1 }}</td>
                <td data-label="Nombre" class="guest-name">{{ guest.fullName }}</td>
                <td data-label="Teléfono">{{ guest.phone || '—' }}</td>
                <td data-label="Personas">{{ guest.guestsCount }}</td>
                <td data-label="Fecha">{{ formatDate(guest.createdAt) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p v-else class="state-message">Aún no hay asistencias confirmadas.</p>
      </template>
    </section>
  </main>
</template>

<style scoped>
.attendance-page {
  min-height: 100vh;
  padding: 32px 20px;
  background:
    radial-gradient(circle at 50% 20%, rgba(82, 177, 238, 0.22), transparent 28%),
    linear-gradient(180deg, #071a42, #07518e 70%, #071a42);
  color: #fff;
  font-family: Inter, "Segoe UI", sans-serif;
}

.attendance-panel {
  width: min(1100px, 100%);
  margin: 0 auto;
  padding: 28px;
  border: 1px solid rgba(229, 193, 88, 0.32);
  border-radius: 20px;
  background: rgba(7, 26, 66, 0.82);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(10px);
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.panel-kicker {
  margin: 0 0 5px;
  color: #f6d878;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.panel-header h1 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(26px, 5vw, 38px);
}

.refresh-button {
  min-width: 120px;
  min-height: 42px;
  border: 1px solid rgba(229, 193, 88, 0.5);
  border-radius: 999px;
  background: linear-gradient(135deg, #fff3a8, #8fd3ff);
  color: #08244a;
  font-weight: 800;
  cursor: pointer;
}

.refresh-button:disabled {
  cursor: wait;
  opacity: 0.65;
}

.total-card {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 18px;
  padding: 10px 14px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
}

.total-card strong {
  display: grid;
  min-width: 38px;
  height: 38px;
  place-items: center;
  border-radius: 50%;
  background: #f6d878;
  color: #08244a;
}

.table-wrapper {
  overflow-x: auto;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 14px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  text-align: left;
}

th {
  background: rgba(143, 211, 255, 0.1);
  color: #f6d878;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

tbody tr:hover {
  background: rgba(255, 255, 255, 0.04);
}

tbody tr:last-child td {
  border-bottom: 0;
}

.guest-name {
  font-weight: 800;
}

.state-message {
  padding: 22px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.05);
  text-align: center;
}

.state-message.error {
  color: #ffbdba;
}

@media (max-width: 680px) {
  .attendance-page {
    padding: 12px;
  }

  .attendance-panel {
    padding: 16px;
  }

  .panel-header {
    align-items: flex-start;
  }

  .refresh-button {
    min-width: 90px;
  }

  table,
  tbody,
  tr,
  td {
    display: block;
  }

  thead {
    display: none;
  }

  tr {
    padding: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  td {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    border: 0;
    padding: 7px 4px;
  }

  td::before {
    content: attr(data-label);
    color: #f6d878;
    font-weight: 800;
  }
}
</style>
