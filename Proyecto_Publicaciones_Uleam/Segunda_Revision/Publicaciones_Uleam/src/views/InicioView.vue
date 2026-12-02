<script setup>
import { computed } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import BarChart from '@/components/BarChart.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { formatDate } from '@/utils/format'

const { state, isAdmin, misPublicaciones } = useUleamStore()

const totalPubs = computed(() => state.publicaciones.length)
const totalResearchers = computed(() => state.investigadores.length)
const pending = computed(
  () => state.publicaciones.filter((p) => p.estado === 'En revisión').length,
)
const approved = computed(
  () => state.publicaciones.filter((p) => p.estado === 'Aprobada').length,
)
const misPendientes = computed(() =>
  misPublicaciones.value.filter(
    (p) => p.estado === 'En revisión' || p.estado === 'Observada',
  ),
)
const recent = computed(() =>
  isAdmin.value ? state.publicaciones.slice(0, 5) : misPublicaciones.value.slice(0, 5),
)

const chartLabels = computed(() => {
  const current = new Date().getFullYear()
  const base = [2022, 2023, 2024, 2025, Math.max(2026, current)]
  return [...new Set(base)]
})

const chartValues = computed(() =>
  chartLabels.value.map(
    (year) => state.publicaciones.filter((p) => p.fecha?.startsWith(String(year))).length,
  ),
)
</script>

<template>
  <AppLayout title="La investigación, en perspectiva">
    <div class="heading">
      <div>
        <h1>La investigación, en perspectiva</h1>
        <p>
          {{
            isAdmin
              ? 'Panel administrativo: revisa, aprueba u observa la producción científica.'
              : 'Bienvenido/a. Publica tus aportes y da seguimiento a tus revisiones.'
          }}
        </p>
      </div>
      <RouterLink class="btn primary" to="/nueva-publicacion">＋ Nueva publicación</RouterLink>
    </div>

    <div class="grid">
      <div class="card stat">
        <span>{{ isAdmin ? 'Total institucional' : 'Mis publicaciones' }}</span>
        <strong>{{ isAdmin ? totalPubs : misPublicaciones.length }}</strong>
      </div>
      <div class="card stat">
        <span>Investigadores</span>
        <strong>{{ totalResearchers }}</strong>
      </div>
      <div class="card stat">
        <span>{{ isAdmin ? 'En revisión' : 'Mis pendientes' }}</span>
        <strong>{{ isAdmin ? pending : misPendientes.length }}</strong>
      </div>
      <div class="card stat">
        <span>Aprobadas</span>
        <strong>
          {{
            isAdmin
              ? approved
              : misPublicaciones.filter((p) => p.estado === 'Aprobada').length
          }}
        </strong>
      </div>
    </div>

    <div class="two">
      <section class="card">
        <h2>
          {{ isAdmin ? 'Publicaciones recientes' : 'Mis envíos recientes' }}
          <RouterLink
            :to="isAdmin ? '/publicaciones' : '/mis-publicaciones'"
            style="float: right; font-size: 12px"
          >
            Ver todas →
          </RouterLink>
        </h2>
        <div v-if="!recent.length" class="empty">Aún no hay publicaciones para mostrar.</div>
        <div v-for="p in recent" :key="p.id" class="rowitem">
          <div>
            <RouterLink :to="`/detalle/${encodeURIComponent(p.id)}`">
              <b>{{ p.titulo }}</b>
            </RouterLink>
            <p class="hint">{{ p.autores }} · {{ formatDate(p.fecha) }}</p>
          </div>
          <StatusBadge :estado="p.estado" />
        </div>
      </section>

      <section class="card">
        <h2>Publicaciones por año (repositorio local)</h2>
        <BarChart :values="chartValues" :labels="chartLabels" />
      </section>
    </div>

    <div class="two">
      <section class="card">
        <h2>{{ isAdmin ? 'Cola de revisión' : 'Mis observaciones' }}</h2>
        <p class="hint">
          {{
            isAdmin
              ? 'Revisa las publicaciones pendientes de validación y define su estado.'
              : 'Consulta lo que el administrador marcó para corregir o completar.'
          }}
        </p>
        <RouterLink
          v-if="isAdmin"
          :to="{ path: '/publicaciones', query: { estado: 'En revisión' } }"
        >
          Revisar →
        </RouterLink>
        <RouterLink v-else to="/mis-publicaciones">Ir a mis publicaciones →</RouterLink>
      </section>
      <section class="card">
        <h2>Registro institucional</h2>
        <p class="hint">
          Los registros, revisiones y perfiles se persisten en formato JSON dentro de
          <code>localStorage</code>.
        </p>
      </section>
    </div>
  </AppLayout>
</template>
