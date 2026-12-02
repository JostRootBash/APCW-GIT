<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import ReviewPanel from '@/components/ReviewPanel.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { canEditPublicacion, canReviewPublicacion, isOwner } from '@/utils/roles'
import { formatDate } from '@/utils/format'

const route = useRoute()
const { state, getPublicacion, showToast } = useUleamStore()

const publicacion = computed(() => getPublicacion(route.params.id))
const puedeEditar = computed(() => canEditPublicacion(publicacion.value, state.sesion))
const puedeRevisar = computed(() => canReviewPublicacion(state.sesion))
const esPropia = computed(() => isOwner(publicacion.value, state.sesion))

function exportFichaJson() {
  if (!publicacion.value) return
  const json = JSON.stringify(publicacion.value, null, 2)
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json;charset=utf-8' }))
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = `${publicacion.value.id}.json`
  enlace.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  showToast('Ficha JSON descargada')
}

async function copyApaCitation() {
  if (!publicacion.value) return
  const p = publicacion.value
  const year = p.fecha ? p.fecha.slice(0, 4) : 's. f.'
  const revista = p.revista || 'Repositorio Científico ULEAM'
  const doiPart = p.doi ? ` https://doi.org/${p.doi}` : ''
  const cita = `${p.autores} (${year}). ${p.titulo}. ${revista}.${doiPart}`
  try {
    await navigator.clipboard.writeText(cita)
    showToast('Cita APA copiada al portapapeles')
  } catch {
    showToast(cita)
  }
}
</script>

<template>
  <AppLayout title="Detalle de publicación">
    <template v-if="!publicacion">
      <h1>Publicación no encontrada</h1>
      <RouterLink to="/mis-publicaciones">Volver</RouterLink>
    </template>

    <template v-else>
      <div class="heading">
        <div>
          <h1>Detalle de publicación</h1>
          <p>Consulta la información de la publicación.</p>
        </div>
        <div class="btn-group">
          <button class="btn" type="button" @click="copyApaCitation">Copiar cita APA</button>
          <button class="btn" type="button" @click="exportFichaJson">{ } Exportar JSON</button>
          <RouterLink
            v-if="puedeEditar"
            class="btn"
            :to="`/editar/${encodeURIComponent(publicacion.id)}`"
          >
            ✎ {{ publicacion.estado === 'Observada' ? 'Corregir' : 'Editar' }}
          </RouterLink>
        </div>
      </div>

      <div
        v-if="publicacion.estado === 'Observada' && publicacion.observacion"
        class="notice"
        style="margin-bottom: 18px"
      >
        <b>Observación del administrador</b>
        <p style="margin: 8px 0 0">{{ publicacion.observacion }}</p>
        <p class="hint" style="margin: 8px 0 0; color: inherit">
          Corrige el artículo y vuelve a enviarlo. El estado pasará a «En revisión».
        </p>
      </div>

      <div class="split">
        <section class="card">
          <p style="color: var(--green)">ARTÍCULO CIENTÍFICO · {{ publicacion.id }}</p>
          <h1>{{ publicacion.titulo }}</h1>
          <p class="hint">Universidad Laica Eloy Alfaro de Manabí</p>
          <hr />
          <h2>Autores</h2>
          <p>{{ publicacion.autores }}</p>
          <h2>Resumen</h2>
          <p style="line-height: 1.8">{{ publicacion.resumen }}</p>
          <h2>Palabras clave</h2>
          <p>{{ publicacion.palabras }}</p>
        </section>

        <aside>
          <section class="card">
            <h2>
              Estado
              <StatusBadge :estado="publicacion.estado" />
            </h2>
            <p class="hint">Área de investigación</p>
            <p>{{ publicacion.area }}</p>
            <p class="hint">Revista / editorial</p>
            <p>{{ publicacion.revista || 'No especificada' }}</p>
            <p class="hint">Fecha</p>
            <p>{{ formatDate(publicacion.fecha) }}</p>
            <p class="hint">DOI</p>
            <p>{{ publicacion.doi || 'No registrado' }}</p>
            <p class="hint">Registrada por</p>
            <p>{{ publicacion.propietario || 'No registrado' }}</p>
            <template v-if="publicacion.fechaRevision">
              <p class="hint">Última revisión</p>
              <p>{{ formatDate(publicacion.fechaRevision) }}</p>
            </template>
          </section>

          <section class="card" style="margin-top: 16px">
            <h2>Documento</h2>
            <p>{{ publicacion.archivo || 'Sin PDF adjunto' }}</p>
            <p class="hint">
              Esta demostración almacena únicamente el nombre del archivo, no su contenido.
            </p>
          </section>

          <ReviewPanel v-if="puedeRevisar" :publicacion="publicacion" />
        </aside>
      </div>

      <p>
        <RouterLink :to="esPropia ? '/mis-publicaciones' : '/publicaciones'">
          ← Volver
        </RouterLink>
      </p>
    </template>
  </AppLayout>
</template>
