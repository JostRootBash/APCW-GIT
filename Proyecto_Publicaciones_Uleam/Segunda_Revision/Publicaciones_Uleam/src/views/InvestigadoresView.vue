<script setup>
import { computed, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'

const { state } = useUleamStore()
const q = ref('')
const fac = ref('')
const estado = ref('')

const facultades = computed(() => [...new Set(state.investigadores.map((p) => p.facultad))])

const filtrados = computed(() => {
  const consulta = q.value.toLowerCase()
  return state.investigadores.filter(
    (p) =>
      `${p.nombre} ${p.correo}`.toLowerCase().includes(consulta) &&
      (!fac.value || p.facultad === fac.value) &&
      (!estado.value || p.estado === estado.value),
  )
})
</script>

<template>
  <AppLayout title="Investigadores">
    <div class="heading">
      <div>
        <h1>Investigadores</h1>
        <p>Conoce a quienes impulsan la producción científica de nuestra universidad.</p>
      </div>
    </div>

    <section class="card">
      <div class="toolbar">
        <input
          v-model="q"
          aria-label="Buscar investigador"
          placeholder="Buscar por nombre o correo institucional…"
        />
        <select v-model="fac" aria-label="Facultad">
          <option value="">Todas las facultades</option>
          <option v-for="f in facultades" :key="f" :value="f">{{ f }}</option>
        </select>
        <select v-model="estado" aria-label="Estado">
          <option value="">Todos los estados</option>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>

      <h2>Directorio institucional</h2>
      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Facultad</th>
              <th>Área</th>
              <th>Publicaciones</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="!filtrados.length">
              <td colspan="5">Sin resultados</td>
            </tr>
            <tr v-for="p in filtrados" :key="p.correo">
              <td>
                <b>{{ p.nombre }}</b>
                <small>{{ p.correo }}</small>
              </td>
              <td>{{ p.facultad }}</td>
              <td>{{ p.area }}</td>
              <td>{{ p.publicaciones }}</td>
              <td><StatusBadge :estado="p.estado" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </AppLayout>
</template>
