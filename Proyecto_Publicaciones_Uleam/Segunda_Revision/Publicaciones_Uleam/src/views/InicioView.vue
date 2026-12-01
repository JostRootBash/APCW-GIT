<script setup>
import { computed } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import BarChart from '@/components/BarChart.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { formatDate } from '@/utils/format'

const { state } = useUleamStore()

const totalPubs = computed(() => state.publicaciones.length)
const totalResearchers = computed(() => state.investigadores.length)
const pending = computed(
  () => state.publicaciones.filter((p) => p.estado === 'En revisión').length,
)
const approved = computed(
  () => state.publicaciones.filter((p) => p.estado === 'Aprobada').length,
)
const recent = computed(() => state.publicaciones.slice(0, 5))
const chartValues = [14, 18, 24, 32, 40]
const chartLabels = [2021, 2022, 2023, 2024, 2025]
</script>

<template>
  <AppLayout title="La investigación, en perspectiva">
    <div class="heading">
      <div>
        <h1>La investigación, en perspectiva</h1>
        <p>Bienvenido/a. Este es el resumen de la producción científica de la ULEAM.</p>
      </div>
      <RouterLink class="btn primary" to="/nueva-publicacion">＋ Nueva publicación</RouterLink>
    </div>

    <div class="grid">
      <div class="card stat">
        <span>Total de publicaciones</span>
        <strong>{{ totalPubs }}</strong>
      </div>
      <div class="card stat">
        <span>Investigadores</span>
        <strong>{{ totalResearchers }}</strong>
      </div>
      <div class="card stat">
        <span>En revisión</span>
        <strong>{{ pending }}</strong>
      </div>
      <div class="card stat">
        <span>Aprobadas</span>
        <strong>{{ approved }}</strong>
      </div>
    </div>

    <div class="two">
      <section class="card">
        <h2>
          Publicaciones recientes
          <RouterLink to="/publicaciones" style="float: right; font-size: 12px">
            Ver todas →
          </RouterLink>
        </h2>
        <div>
          <div v-for="p in recent" :key="p.id" class="rowitem">
            <div>
              <RouterLink :to="`/detalle/${encodeURIComponent(p.id)}`">
                <b>{{ p.titulo }}</b>
              </RouterLink>
              <p class="hint">{{ p.autores }} · {{ formatDate(p.fecha) }}</p>
            </div>
            <StatusBadge :estado="p.estado" />
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Publicaciones por año (datos ilustrativos)</h2>
        <BarChart :values="chartValues" :labels="chartLabels" />
      </section>
    </div>

    <div class="two">
      <section class="card">
        <h2>Tu próxima revisión</h2>
        <p class="hint">Consulta las publicaciones pendientes de validación.</p>
        <RouterLink :to="{ path: '/publicaciones', query: { estado: 'En revisión' } }">
          Revisar →
        </RouterLink>
      </section>
      <section class="card">
        <h2>Registro institucional</h2>
        <p class="hint">
          Los registros creados en este prototipo se guardan en tu navegador.
        </p>
      </section>
    </div>
  </AppLayout>
</template>
