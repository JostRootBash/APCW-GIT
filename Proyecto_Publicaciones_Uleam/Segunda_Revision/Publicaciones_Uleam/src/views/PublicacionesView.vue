<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { AREAS, ESTADOS_PUB } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { canDeletePublicacion, canEditPublicacion, canReviewPublicacion } from '@/utils/roles'
import { formatDate } from '@/utils/format'

const route = useRoute()
const { state, isAdmin, deletePublicacion } = useUleamStore()

const search = ref('')
const year = ref('')
const area = ref('')
const status = ref('')

watch(
  () => route.query.estado,
  (valor) => {
    if (typeof valor === 'string') status.value = valor
  },
  { immediate: true },
)

const tabs = [
  { value: '', label: 'Todas' },
  { value: 'Aprobada', label: 'Aprobadas' },
  { value: 'En revisión', label: 'En revisión' },
  { value: 'Observada', label: 'Observadas' },
]

const filtradas = computed(() => {
  const q = search.value.toLowerCase()
  return state.publicaciones.filter((p) => {
    const texto = `${p.titulo} ${p.autores} ${p.doi || ''}`.toLowerCase()
    return (
      texto.includes(q) &&
      (!status.value || p.estado === status.value) &&
      (!area.value || p.area === area.value) &&
      (!year.value || p.fecha.startsWith(year.value))
    )
  })
})

function countByStatus(valor) {
  if (!valor) return state.publicaciones.length
  return state.publicaciones.filter((p) => p.estado === valor).length
}

function onDelete(id) {
  if (confirm('¿Eliminar esta publicación?')) {
    deletePublicacion(id)
  }
}
</script>

<template>
  <AppLayout title="Publicaciones">
    <div class="heading">
      <div>
        <h1>Publicaciones</h1>
        <p>
          {{
            isAdmin
              ? 'Catálogo institucional. Desde el detalle puedes aprobar u observar cada artículo.'
              : 'Catálogo institucional de la producción científica ULEAM.'
          }}
        </p>
      </div>
      <RouterLink class="btn primary" to="/nueva-publicacion">＋ Nueva publicación</RouterLink>
    </div>

    <section class="card">
      <div class="toolbar">
        <input
          v-model="search"
          aria-label="Buscar publicaciones"
          placeholder="Buscar por título, autor o DOI…"
        />
        <select v-model="year" aria-label="Año">
          <option value="">Todos los años</option>
          <option v-for="y in [2026, 2025, 2024, 2023, 2022, 2021]" :key="y" :value="String(y)">
            {{ y }}
          </option>
        </select>
        <select v-model="area" aria-label="Área">
          <option value="">Todas las áreas</option>
          <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
        </select>
        <select v-model="status" aria-label="Estado">
          <option value="">Todos los estados</option>
          <option v-for="e in ESTADOS_PUB" :key="e" :value="e">{{ e }}</option>
        </select>
      </div>

      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          :class="{ active: status === tab.value }"
          @click="status = tab.value"
        >
          {{ tab.label }} · {{ countByStatus(tab.value) }}
        </button>
      </div>

      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>Área</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!filtradas.length">
              <td colspan="6" class="empty">No hay publicaciones que coincidan.</td>
            </tr>
            <tr v-for="p in filtradas" :key="p.id">
              <td>
                <b>{{ p.titulo }}</b>
                <small>{{ p.id }}</small>
              </td>
              <td>{{ p.autores }}</td>
              <td>{{ p.area }}</td>
              <td>{{ formatDate(p.fecha) }}</td>
              <td><StatusBadge :estado="p.estado" /></td>
              <td>
                <div class="actions">
                  <RouterLink
                    :to="`/detalle/${encodeURIComponent(p.id)}`"
                    :title="canReviewPublicacion(state.sesion) ? 'Ver / revisar' : 'Ver'"
                  >
                    {{ canReviewPublicacion(state.sesion) ? '✓' : '◉' }}
                  </RouterLink>
                  <RouterLink
                    v-if="canEditPublicacion(p, state.sesion)"
                    :to="`/editar/${encodeURIComponent(p.id)}`"
                    title="Editar"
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
        Mostrando {{ filtradas.length }} de {{ state.publicaciones.length }} registros
      </p>
    </section>
  </AppLayout>
</template>
