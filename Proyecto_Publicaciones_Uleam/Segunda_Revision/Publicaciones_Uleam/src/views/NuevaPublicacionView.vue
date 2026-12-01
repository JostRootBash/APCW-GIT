<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { canEditPublicacion } from '@/utils/roles'
import { isValidDoi, todayISO } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const { state, getPublicacion, savePublicacion, showToast } = useUleamStore()

const editId = computed(() => route.params.id || null)
const isEdit = computed(() => Boolean(editId.value))
const fileInfo = ref('No hay archivo seleccionado.')
const pdfFile = ref(null)
const observacionAdmin = ref('')

const form = reactive({
  titulo: '',
  autores: '',
  area: 'Tecnología',
  resumen: '',
  palabras: '',
  revista: '',
  fecha: todayISO(),
  doi: '',
  archivo: '',
  estado: 'En revisión',
})

onMounted(() => {
  if (!editId.value) {
    form.autores = `${state.sesion?.nombres || ''} ${state.sesion?.apellidos || ''}`.trim()
    return
  }

  const existente = getPublicacion(editId.value)
  if (!existente) {
    showToast('Publicación no encontrada')
    router.push({ name: 'mis-publicaciones' })
    return
  }

  if (!canEditPublicacion(existente, state.sesion)) {
    showToast('No tienes permiso para editar esta publicación.')
    router.push({ name: 'detalle', params: { id: editId.value } })
    return
  }

  Object.assign(form, {
    titulo: existente.titulo,
    autores: existente.autores,
    area: existente.area,
    resumen: existente.resumen,
    palabras: existente.palabras,
    revista: existente.revista || '',
    fecha: existente.fecha,
    doi: existente.doi || '',
    archivo: existente.archivo || '',
    estado: existente.estado,
  })
  observacionAdmin.value = existente.observacion || ''
  fileInfo.value = existente.archivo
    ? `Archivo actual: ${existente.archivo}`
    : 'No hay archivo seleccionado.'
})

function onFileChange(event) {
  const archivo = event.target.files?.[0]
  pdfFile.value = archivo || null
  fileInfo.value = archivo
    ? `${archivo.name} · ${(archivo.size / 1048576).toFixed(2)} MB`
    : 'No hay archivo seleccionado.'
}

function onSubmit() {
  const archivo = pdfFile.value
  if (
    archivo &&
    ((!archivo.name.toLowerCase().endsWith('.pdf') && archivo.type !== 'application/pdf') ||
      archivo.size > 20 * 1048576)
  ) {
    showToast('Adjunta un PDF válido de máximo 20 MB')
    return
  }
  if (!isValidDoi(form.doi)) {
    showToast('El DOI debe tener un formato como 10.1234/ejemplo')
    return
  }

  const datos = {
    titulo: form.titulo,
    autores: form.autores,
    area: form.area,
    resumen: form.resumen,
    palabras: form.palabras,
    revista: form.revista,
    fecha: form.fecha,
    doi: form.doi,
    id: editId.value || `PUB-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
    archivo: archivo?.name || form.archivo || '',
  }

  savePublicacion(datos, editId.value)
  setTimeout(() => router.push({ name: 'mis-publicaciones' }), 600)
}
</script>

<template>
  <AppLayout :title="isEdit ? 'Editar publicación' : 'Nueva publicación'">
    <div class="heading">
      <div>
        <h1>{{ isEdit ? 'Editar publicación' : 'Nueva publicación' }}</h1>
        <p>
          {{
            isEdit
              ? 'Corrige o completa tu contribución científica.'
              : 'Registra una contribución científica para su revisión.'
          }}
        </p>
      </div>
      <span class="hint">* Campos obligatorios</span>
    </div>

    <div v-if="observacionAdmin" class="notice" style="margin-bottom: 18px">
      <b>Debes atender esta observación del administrador</b>
      <p style="margin: 8px 0 0">{{ observacionAdmin }}</p>
    </div>

    <form @submit.prevent="onSubmit">
      <div class="split">
        <section class="card">
          <h2>Información de la publicación</h2>
          <div class="formgrid">
            <div class="field full">
              <label for="titulo">Título *</label>
              <input id="titulo" v-model="form.titulo" maxlength="180" required />
            </div>
            <div class="field">
              <label for="autores">Autores *</label>
              <input
                id="autores"
                v-model="form.autores"
                placeholder="Nombre; Nombre"
                required
              />
            </div>
            <div class="field">
              <label for="area">Área de investigación *</label>
              <select id="area" v-model="form.area">
                <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
              </select>
            </div>
            <div class="field full">
              <label for="resumen">Resumen *</label>
              <textarea id="resumen" v-model="form.resumen" rows="5" minlength="30" required />
            </div>
            <div class="field full">
              <label for="palabras">Palabras clave *</label>
              <input
                id="palabras"
                v-model="form.palabras"
                placeholder="Palabra; palabra"
                required
              />
            </div>
            <div class="field">
              <label for="revista">Revista / editorial</label>
              <input id="revista" v-model="form.revista" />
            </div>
            <div class="field">
              <label for="fecha">Fecha de publicación *</label>
              <input id="fecha" v-model="form.fecha" type="date" required />
            </div>
            <div class="field full">
              <label for="doi">DOI (opcional)</label>
              <input id="doi" v-model="form.doi" placeholder="10.xxxx/xxxxx" />
            </div>
          </div>
        </section>

        <aside>
          <section class="card">
            <h2>Documento de respaldo</h2>
            <label for="pdf">Seleccionar archivo PDF (máximo 20 MB)</label>
            <input id="pdf" accept="application/pdf,.pdf" type="file" @change="onFileChange" />
            <p class="hint">{{ fileInfo }}</p>
            <p class="hint">El archivo se valida localmente. No se sube a ningún servidor.</p>
          </section>
          <section class="card" style="margin-top: 16px">
            <h2>¿Qué sucede al guardar?</h2>
            <p class="hint">
              Docentes y estudiantes envían la publicación a «En revisión». Solo el administrador
              puede aprobarla u observarla con una justificación.
            </p>
          </section>
        </aside>
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px">
        <RouterLink class="btn" to="/mis-publicaciones">Cancelar</RouterLink>
        <button class="btn primary" type="submit">✓ Guardar publicación</button>
      </div>
    </form>
  </AppLayout>
</template>
