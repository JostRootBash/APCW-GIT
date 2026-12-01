<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import { useUleamStore } from '@/stores/uleam'
import { formatDate } from '@/utils/format'

const route = useRoute()
const { getPublicacion } = useUleamStore()

const publicacion = computed(() => getPublicacion(route.params.id))
</script>

<template>
  <AppLayout title="Detalle de publicación">
    <template v-if="!publicacion">
      <h1>Publicación no encontrada</h1>
      <RouterLink to="/publicaciones">Volver</RouterLink>
    </template>

    <template v-else>
      <div class="heading">
        <div>
          <h1>Detalle de publicación</h1>
          <p>Consulta la información de la publicación.</p>
        </div>
        <RouterLink class="btn" :to="`/editar/${encodeURIComponent(publicacion.id)}`">
          ✎ Editar
        </RouterLink>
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
          </section>
          <section class="card" style="margin-top: 16px">
            <h2>Documento</h2>
            <p>{{ publicacion.archivo || 'Sin PDF adjunto' }}</p>
            <p class="hint">
              Esta demostración almacena únicamente el nombre del archivo, no su contenido.
            </p>
          </section>
        </aside>
      </div>

      <p>
        <RouterLink to="/publicaciones">← Volver a publicaciones</RouterLink>
      </p>
    </template>
  </AppLayout>
</template>
