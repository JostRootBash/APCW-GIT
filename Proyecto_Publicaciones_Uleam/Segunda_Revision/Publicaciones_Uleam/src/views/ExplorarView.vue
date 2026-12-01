<script setup>
import { computed, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { formatDate } from '@/utils/format'

const { state } = useUleamStore()
const q = ref('')
const area = ref('')
const tab = ref('todos')

const articulos = computed(() => {
  const consulta = q.value.toLowerCase()
  return state.publicaciones.filter(
    (p) =>
      p.estado === 'Aprobada' &&
      (!area.value || p.area === area.value) &&
      `${p.titulo} ${p.autores} ${p.resumen}`.toLowerCase().includes(consulta),
  )
})

const personas = computed(() => {
  const consulta = q.value.toLowerCase()
  return state.investigadores.filter(
    (p) =>
      (!area.value || p.area === area.value) &&
      `${p.nombre} ${p.area}`.toLowerCase().includes(consulta),
  )
})

const showArticles = computed(() => tab.value !== 'investigadores')
const showPeople = computed(() => tab.value !== 'articulos')
</script>

<template>
  <AppLayout title="Explorar">
    <div class="heading">
      <div>
        <h1>Explorar la comunidad científica</h1>
        <p>Descubre publicaciones de otros docentes e investigadores.</p>
      </div>
    </div>

    <section class="card">
      <div class="toolbar">
        <input
          v-model="q"
          aria-label="Buscar en la comunidad"
          placeholder="Buscar artículos e investigadores…"
        />
        <select v-model="area" aria-label="Área">
          <option value="">Todas las áreas</option>
          <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
        </select>
      </div>
      <div class="tabs">
        <button type="button" :class="{ active: tab === 'todos' }" @click="tab = 'todos'">
          Todos
        </button>
        <button
          type="button"
          :class="{ active: tab === 'articulos' }"
          @click="tab = 'articulos'"
        >
          Artículos
        </button>
        <button
          type="button"
          :class="{ active: tab === 'investigadores' }"
          @click="tab = 'investigadores'"
        >
          Investigadores
        </button>
      </div>
    </section>

    <div class="two">
      <section v-show="showArticles">
        <h2>Artículos · {{ articulos.length }}</h2>
        <div v-if="!articulos.length" class="card">No hay artículos aprobados que coincidan.</div>
        <div v-for="p in articulos" :key="p.id" class="card" style="margin-bottom: 12px">
          <p class="hint">Artículo · {{ p.area }} · {{ formatDate(p.fecha) }}</p>
          <h2>{{ p.titulo }}</h2>
          <p class="hint">{{ p.resumen }}</p>
          <p>
            {{ p.autores }}
            <RouterLink
              style="float: right"
              :to="`/detalle/${encodeURIComponent(p.id)}`"
            >
              Ver publicación →
            </RouterLink>
          </p>
        </div>
      </section>

      <aside v-show="showPeople">
        <h2>Investigadores · {{ personas.length }}</h2>
        <div v-for="p in personas" :key="p.correo" class="card" style="margin-bottom: 12px">
          <b>{{ p.nombre }}</b>
          <p class="hint">{{ p.facultad }} · {{ p.area }}</p>
          <p class="hint">{{ p.correo }}</p>
          <b style="color: var(--green)">{{ p.publicaciones }} publicaciones</b>
        </div>
      </aside>
    </div>
  </AppLayout>
</template>
