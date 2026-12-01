<script setup>
import { computed, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { canDeletePublicacion, canEditPublicacion } from '@/utils/roles'
import { formatDate } from '@/utils/format'

const { state, misPublicaciones, deletePublicacion } = useUleamStore()

const filtro = ref('pendientes')

const tabs = [
  { value: 'pendientes', label: 'En revisión / Observadas' },
  { value: 'todas', label: 'Todas las mías' },
  { value: 'En revisión', label: 'En revisión' },
  { value: 'Observada', label: 'Observadas' },
  { value: 'Aprobada', label: 'Aprobadas' },
]

const lista = computed(() => {
  if (filtro.value === 'todas') return misPublicaciones.value
  if (filtro.value === 'pendientes') {
    return misPublicaciones.value.filter(
      (p) => p.estado === 'En revisión' || p.estado === 'Observada',
    )
  }
  return misPublicaciones.value.filter((p) => p.estado === filtro.value)
})

function countTab(value) {
  if (value === 'todas') return misPublicaciones.value.length
  if (value === 'pendientes') {
    return misPublicaciones.value.filter(
      (p) => p.estado === 'En revisión' || p.estado === 'Observada',
    ).length
  }
  return misPublicaciones.value.filter((p) => p.estado === value).length
}

function onDelete(id) {
  if (confirm('¿Eliminar esta publicación?')) {
    deletePublicacion(id)
  }
}
</script>

<template>
  <AppLayout title="Mis publicaciones">
    <div class="heading">
      <div>
        <h1>Mis publicaciones</h1>
        <p>
          Aquí ves solo lo que has enviado: en revisión, observadas para corregir y aprobadas.
        </p>
      </div>
      <RouterLink class="btn primary" to="/nueva-publicacion">＋ Nueva publicación</RouterLink>
    </div>

    <section class="card">
      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          :class="{ active: filtro === tab.value }"
          @click="filtro = tab.value"
        >
          {{ tab.label }} · {{ countTab(tab.value) }}
        </button>
      </div>

      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Área</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Observación del admin</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!lista.length">
              <td colspan="6" class="empty">
                No tienes publicaciones en este filtro. Crea una nueva para enviarla a revisión.
              </td>
            </tr>
            <tr v-for="p in lista" :key="p.id">
              <td>
                <b>{{ p.titulo }}</b>
                <small>{{ p.id }}</small>
              </td>
              <td>{{ p.area }}</td>
              <td>{{ formatDate(p.fecha) }}</td>
              <td><StatusBadge :estado="p.estado" /></td>
              <td>
                <span v-if="p.estado === 'Observada' && p.observacion" class="hint">
                  {{ p.observacion }}
                </span>
                <span v-else class="hint">—</span>
              </td>
              <td>
                <div class="actions">
                  <RouterLink :to="`/detalle/${encodeURIComponent(p.id)}`" title="Ver">◉</RouterLink>
                  <RouterLink
                    v-if="canEditPublicacion(p, state.sesion)"
                    :to="`/editar/${encodeURIComponent(p.id)}`"
                    title="Corregir / editar"
                  >
                    ✎
                  </RouterLink>
                  <button
                    v-if="canDeletePublicacion(p, state.sesion)"
                    type="button"
                    title="Eliminar"
                    @click="onDelete(p.id)"
                  >
                    ✕
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="hint">
        Si una publicación está «Observada», corrígela según la justificación del administrador.
        Al guardar volverá automáticamente a «En revisión».
      </p>
    </section>
  </AppLayout>
</template>
