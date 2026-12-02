<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { canEditPublicacion } from '@/utils/roles'
import { todayISO } from '@/utils/format'
import {
  cleanText,
  isRequired,
  isValidDoi,
  isValidKeywords,
  isValidPdfFile,
  isValidPublicationDate,
} from '@/utils/validators'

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

const errors = reactive({
  titulo: '',
  autores: '',
  area: '',
  resumen: '',
  palabras: '',
  revista: '',
  fecha: '',
  doi: '',
  archivo: '',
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
  const archivo = event.target.files?.[0] || null
  pdfFile.value = archivo
  errors.archivo = ''

  if (!archivo) {
    fileInfo.value = form.archivo ? `Archivo actual: ${form.archivo}` : 'No hay archivo seleccionado.'
    return
  }

  if (!isValidPdfFile(archivo)) {
    errors.archivo = 'El respaldo debe ser un archivo PDF válido de máximo 20 MB.'
  }
  fileInfo.value = `${archivo.name} · ${(archivo.size / 1048576).toFixed(2)} MB`
}

function validate() {
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  const titulo = cleanText(form.titulo)
  if (!isRequired(titulo, 10) || titulo.length > 180) {
    errors.titulo = 'El título debe tener entre 10 y 180 caracteres.'
  }

  if (!isRequired(form.autores, 3)) {
    errors.autores = 'Indica al menos un autor válido (mínimo 3 caracteres).'
  }

  if (!AREAS.includes(form.area)) {
    errors.area = 'Selecciona un área de investigación válida.'
  }

  const resumen = cleanText(form.resumen)
  if (!isRequired(resumen, 30)) {
    errors.resumen = 'El resumen debe tener al menos 30 caracteres reales (sin contar espacios).'
  }

  if (!isValidKeywords(form.palabras)) {
    errors.palabras = 'Ingresa al menos 2 palabras clave separadas por ";" o ",".'
  }

  const revista = cleanText(form.revista)
  if (revista && revista.length < 3) {
    errors.revista = 'Si indicas revista/editorial, escribe al menos 3 caracteres.'
  }

  if (!isValidPublicationDate(form.fecha)) {
    errors.fecha = 'Ingresa una fecha válida entre 1990 y la fecha actual.'
  }

  if (!isValidDoi(form.doi)) {
    errors.doi = 'El DOI debe tener formato válido (ej. 10.5281/zenodo.2025040).'
  }

  if (!isValidPdfFile(pdfFile.value)) {
    errors.archivo = 'Adjunta un archivo PDF válido de máximo 20 MB.'
  }

  return Object.values(errors).every((e) => !e)
}

function onSubmit() {
  if (!validate()) {
    showToast('Revisa los errores del formulario antes de guardar.')
    return
  }

  const datos = {
    titulo: cleanText(form.titulo),
    autores: cleanText(form.autores),
    area: form.area,
    resumen: cleanText(form.resumen),
    palabras: cleanText(form.palabras),
    revista: cleanText(form.revista),
    fecha: form.fecha,
    doi: cleanText(form.doi),
    id: editId.value || `PUB-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
    archivo: pdfFile.value?.name || form.archivo || '',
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

    <form novalidate @submit.prevent="onSubmit">
      <div class="split">
        <section class="card">
          <h2>Información de la publicación</h2>
          <div class="formgrid">
            <div class="field full">
              <label for="titulo">Título *</label>
              <input
                id="titulo"
                v-model="form.titulo"
                maxlength="180"
                :class="{ 'input-invalid': errors.titulo }"
                @input="errors.titulo = ''"
              />
              <p v-if="errors.titulo" class="field-error">{{ errors.titulo }}</p>
            </div>
            <div class="field">
              <label for="autores">Autores *</label>
              <input
                id="autores"
                v-model="form.autores"
                placeholder="Nombre; Nombre"
                :class="{ 'input-invalid': errors.autores }"
                @input="errors.autores = ''"
              />
              <p v-if="errors.autores" class="field-error">{{ errors.autores }}</p>
            </div>
            <div class="field">
              <label for="area">Área de investigación *</label>
              <select
                id="area"
                v-model="form.area"
                :class="{ 'input-invalid': errors.area }"
                @change="errors.area = ''"
              >
                <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
              </select>
              <p v-if="errors.area" class="field-error">{{ errors.area }}</p>
            </div>
            <div class="field full">
              <label for="resumen">Resumen * ({{ cleanText(form.resumen).length }} caracteres)</label>
              <textarea
                id="resumen"
                v-model="form.resumen"
                rows="5"
                :class="{ 'input-invalid': errors.resumen }"
                @input="errors.resumen = ''"
              />
              <p v-if="errors.resumen" class="field-error">{{ errors.resumen }}</p>
            </div>
            <div class="field full">
              <label for="palabras">Palabras clave *</label>
              <input
                id="palabras"
                v-model="form.palabras"
                placeholder="Palabra 1; palabra 2"
                :class="{ 'input-invalid': errors.palabras }"
                @input="errors.palabras = ''"
              />
              <p v-if="errors.palabras" class="field-error">{{ errors.palabras }}</p>
            </div>
            <div class="field">
              <label for="revista">Revista / editorial</label>
              <input
                id="revista"
                v-model="form.revista"
                :class="{ 'input-invalid': errors.revista }"
                @input="errors.revista = ''"
              />
              <p v-if="errors.revista" class="field-error">{{ errors.revista }}</p>
            </div>
            <div class="field">
              <label for="fecha">Fecha de publicación *</label>
              <input
                id="fecha"
                v-model="form.fecha"
                type="date"
                :max="todayISO()"
                :class="{ 'input-invalid': errors.fecha }"
                @input="errors.fecha = ''"
              />
              <p v-if="errors.fecha" class="field-error">{{ errors.fecha }}</p>
            </div>
            <div class="field full">
              <label for="doi">DOI (opcional)</label>
              <input
                id="doi"
                v-model="form.doi"
                placeholder="10.xxxx/xxxxx"
                :class="{ 'input-invalid': errors.doi }"
                @input="errors.doi = ''"
              />
              <p v-if="errors.doi" class="field-error">{{ errors.doi }}</p>
            </div>
          </div>
        </section>

        <aside>
          <section class="card">
            <h2>Documento de respaldo</h2>
            <label for="pdf">Seleccionar archivo PDF (máximo 20 MB)</label>
            <input id="pdf" accept="application/pdf,.pdf" type="file" @change="onFileChange" />
            <p class="hint">{{ fileInfo }}</p>
            <p v-if="errors.archivo" class="field-error">{{ errors.archivo }}</p>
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
