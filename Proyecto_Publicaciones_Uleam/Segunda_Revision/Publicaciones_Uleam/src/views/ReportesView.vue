<script setup>
import { computed, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import BarChart from '@/components/BarChart.vue'
import { AREAS } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'

const { state, updateReportFilters, showToast } = useUleamStore()

const availableYears = computed(() => {
  const current = new Date().getFullYear()
  const years = []
  for (let y = 2021; y <= Math.max(2026, current); y += 1) years.push(y)
  return years
})

const from = ref(state.reportFilters?.from || '2021')
const to = ref(state.reportFilters?.to || String(Math.max(2026, new Date().getFullYear())))
const area = ref(state.reportFilters?.area || '')
const filterError = ref('')
const applied = ref({
  from: Number(from.value),
  to: Number(to.value),
  area: area.value,
})

function applyFilters() {
  filterError.value = ''
  const desde = Number(from.value)
  const hasta = Number(to.value)
  if (Number.isNaN(desde) || Number.isNaN(hasta) || desde > hasta) {
    filterError.value = 'El año inicial no puede ser mayor que el año final.'
    showToast(filterError.value)
    return
  }
  applied.value = { from: desde, to: hasta, area: area.value }
  updateReportFilters({ from: String(desde), to: String(hasta), area: area.value })
}

const filtradas = computed(() =>
  state.publicaciones.filter((p) => {
    const anio = Number(p.fecha.slice(0, 4))
    return (
      anio >= applied.value.from &&
      anio <= applied.value.to &&
      (!applied.value.area || p.area === applied.value.area)
    )
  }),
)

const reportTotal = computed(() => filtradas.value.length)
const reportResearchers = computed(() => state.investigadores.length)
const reportRate = computed(() => {
  if (!filtradas.value.length) return '0 %'
  const aprobadas = filtradas.value.filter((p) => p.estado === 'Aprobada').length
  return `${Math.round((aprobadas / filtradas.value.length) * 100)} %`
})
const reportPending = computed(
  () => filtradas.value.filter((p) => p.estado === 'En revisión').length,
)

const areaStats = computed(() =>
  AREAS.map((nombre) => {
    const cantidad = filtradas.value.filter((p) => p.area === nombre).length
    const porcentaje = filtradas.value.length ? (cantidad / filtradas.value.length) * 100 : 0
    return { nombre, cantidad, porcentaje }
  }),
)

const years = computed(() => {
  const list = []
  for (let y = applied.value.from; y <= applied.value.to; y += 1) list.push(y)
  return list
})

const barValues = computed(() =>
  years.value.map((y) => filtradas.value.filter((p) => p.fecha.startsWith(String(y))).length),
)

const tableRows = computed(() =>
  AREAS.map((nombre) => {
    const lista = filtradas.value.filter((p) => p.area === nombre)
    return {
      area: nombre,
      total: lista.length,
      aprobadas: lista.filter((p) => p.estado === 'Aprobada').length,
      revision: lista.filter((p) => p.estado === 'En revisión').length,
      observadas: lista.filter((p) => p.estado === 'Observada').length,
    }
  }),
)

function downloadFile(content, filename, mimeType) {
  const url = URL.createObjectURL(new Blob([content], { type: mimeType }))
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = filename
  enlace.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function exportCsv() {
  const columnas = ['id', 'titulo', 'autores', 'area', 'fecha', 'estado', 'doi']
  const csv = [
    columnas.join(','),
    ...filtradas.value.map((p) =>
      columnas.map((c) => `"${String(p[c] || '').replace(/"/g, '""')}"`).join(','),
    ),
  ].join('\r\n')

  downloadFile('\ufeff' + csv, 'reporte_uleam.csv', 'text/csv;charset=utf-8')
  showToast('Reporte CSV exportado')
}

function exportJson() {
  const payload = {
    institucion: 'Universidad Laica Eloy Alfaro de Manabí (ULEAM)',
    filtros: applied.value,
    generadoEn: new Date().toISOString(),
    resumen: {
      totalPublicaciones: reportTotal.value,
      investigadores: reportResearchers.value,
      tasaAprobacion: reportRate.value,
      enRevision: reportPending.value,
      porArea: tableRows.value,
    },
    publicaciones: filtradas.value,
  }

  downloadFile(JSON.stringify(payload, null, 2), 'reporte_uleam.json', 'application/json;charset=utf-8')
  showToast('Reporte JSON exportado')
}
</script>

<template>
  <AppLayout title="Reportes">
    <div class="heading">
      <div>
        <h1>Reportes de producción científica</h1>
        <p>Una visión consolidada de los registros disponibles.</p>
      </div>
      <div class="btn-group">
        <button class="btn" type="button" @click="exportJson">{ } Exportar JSON</button>
        <button class="btn primary" type="button" @click="exportCsv">↓ Exportar CSV</button>
      </div>
    </div>

    <section class="card">
      <div class="toolbar">
        <select v-model="from" aria-label="Desde" @change="filterError = ''">
          <option v-for="y in availableYears" :key="'f' + y" :value="String(y)">
            {{ y }}
          </option>
        </select>
        <select v-model="to" aria-label="Hasta" @change="filterError = ''">
          <option v-for="y in availableYears" :key="'t' + y" :value="String(y)">
            {{ y }}
          </option>
        </select>
        <select v-model="area" aria-label="Área">
          <option value="">Todas las áreas</option>
          <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
        </select>
        <button class="btn" type="button" @click="applyFilters">Aplicar filtros</button>
      </div>
      <p v-if="filterError" class="field-error">{{ filterError }}</p>
    </section>

    <div class="grid" style="margin-top: 18px">
      <div class="card stat">
        <span>Publicaciones del periodo</span>
        <strong>{{ reportTotal }}</strong>
      </div>
      <div class="card stat">
        <span>Investigadores registrados</span>
        <strong>{{ reportResearchers }}</strong>
      </div>
      <div class="card stat">
        <span>Tasa de aprobación</span>
        <strong>{{ reportRate }}</strong>
      </div>
      <div class="card stat">
        <span>En revisión</span>
        <strong>{{ reportPending }}</strong>
      </div>
    </div>

    <div class="two">
      <section class="card">
        <h2>Distribución por área</h2>
        <div>
          <div v-for="item in areaStats" :key="item.nombre" style="margin-bottom: 12px">
            <p>
              {{ item.nombre }}
              <b style="float: right">{{ item.cantidad }}</b>
            </p>
            <div class="progress">
              <div :style="{ width: item.porcentaje + '%' }"></div>
            </div>
          </div>
        </div>
      </section>
      <section class="card">
        <h2>Publicaciones por año</h2>
        <BarChart :values="barValues" :labels="years" />
      </section>
    </div>

    <section class="card" style="margin-top: 18px">
      <h2>Resumen por área</h2>
      <div class="tablewrap">
        <table>
          <thead>
            <tr>
              <th>Área</th>
              <th>Total</th>
              <th>Aprobadas</th>
              <th>En revisión</th>
              <th>Observadas</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tableRows" :key="row.area">
              <td>{{ row.area }}</td>
              <td>{{ row.total }}</td>
              <td>{{ row.aprobadas }}</td>
              <td>{{ row.revision }}</td>
              <td>{{ row.observadas }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </AppLayout>
</template>
