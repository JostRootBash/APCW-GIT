<script setup>
import { onMounted, reactive, ref } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS, FACULTADES } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import {
  cleanText,
  isValidOrcid,
  isValidPersonName,
} from '@/utils/validators'

const {
  state,
  updateSesion,
  updatePreferencias,
  exportRepositoryJson,
  importRepositoryJson,
  resetDemoData,
  showToast,
} = useUleamStore()

const jsonInput = ref(null)

const form = reactive({
  nombres: '',
  apellidos: '',
  facultad: 'FCVT',
  area: 'Tecnología',
  tituloAcademico: '',
  orcid: '',
  bio: '',
})

const errors = reactive({
  nombres: '',
  apellidos: '',
  facultad: '',
  area: '',
  tituloAcademico: '',
  orcid: '',
  bio: '',
})

const prefs = reactive({
  notificaciones: false,
  visible: false,
  resumen: false,
})

onMounted(() => {
  Object.assign(form, {
    nombres: state.sesion?.nombres || '',
    apellidos: state.sesion?.apellidos || '',
    facultad: state.sesion?.facultad || 'FCVT',
    area: state.sesion?.area || 'Tecnología',
    tituloAcademico: state.sesion?.tituloAcademico || '',
    orcid: state.sesion?.orcid || '',
    bio: state.sesion?.bio || '',
  })
  Object.assign(prefs, {
    notificaciones: !!state.preferencias?.notificaciones,
    visible: !!state.preferencias?.visible,
    resumen: !!state.preferencias?.resumen,
  })
})

function validate() {
  Object.keys(errors).forEach((k) => {
    errors[k] = ''
  })

  if (!isValidPersonName(form.nombres)) {
    errors.nombres = 'Ingresa nombres válidos (solo letras, mínimo 2 caracteres).'
  }
  if (!isValidPersonName(form.apellidos)) {
    errors.apellidos = 'Ingresa apellidos válidos (solo letras, mínimo 2 caracteres).'
  }
  if (!FACULTADES.includes(form.facultad)) {
    errors.facultad = 'Selecciona una facultad válida.'
  }
  if (!AREAS.includes(form.area)) {
    errors.area = 'Selecciona un área de investigación válida.'
  }
  const titulo = cleanText(form.tituloAcademico)
  if (titulo && titulo.length < 3) {
    errors.tituloAcademico = 'Si ingresas título académico, debe tener al menos 3 caracteres.'
  }
  if (!isValidOrcid(form.orcid)) {
    errors.orcid = 'Formato ORCID inválido. Ejemplo: 0000-0002-1825-0097.'
  }
  if (cleanText(form.bio).length > 500) {
    errors.bio = 'La biografía no puede superar los 500 caracteres.'
  }

  return Object.values(errors).every((e) => !e)
}

function onSubmit() {
  if (!validate()) {
    showToast('Revisa los campos señalados en tu perfil.')
    return
  }

  updateSesion({
    nombres: cleanText(form.nombres),
    apellidos: cleanText(form.apellidos),
    facultad: form.facultad,
    area: form.area,
    tituloAcademico: cleanText(form.tituloAcademico),
    orcid: cleanText(form.orcid).toUpperCase(),
    bio: cleanText(form.bio),
  })
  updatePreferencias({ ...prefs })
  showToast('Cambios guardados y sincronizados')
}

function downloadBackupJson() {
  const json = exportRepositoryJson()
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json;charset=utf-8' }))
  const enlace = document.createElement('a')
  enlace.href = url
  enlace.download = 'respaldo_publicaciones_uleam.json'
  enlace.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
  showToast('Respaldo JSON descargado')
}

function onImportJsonChange(event) {
  const file = event.target.files?.[0]
  if (!file) return
  if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
    showToast('Selecciona un archivo con extensión .json.')
    return
  }
  const reader = new FileReader()
  reader.onload = () => {
    importRepositoryJson(String(reader.result || ''))
    if (jsonInput.value) jsonInput.value.value = ''
  }
  reader.readAsText(file, 'utf-8')
}

function onResetDemo() {
  if (confirm('¿Restaurar publicaciones e investigadores iniciales desde los archivos JSON?')) {
    resetDemoData()
  }
}
</script>

<template>
  <AppLayout title="Cuenta">
    <div class="heading">
      <div>
        <h1>Configuración de cuenta</h1>
        <p>Mantén tu información actualizada y gestiona tus preferencias y respaldos JSON.</p>
      </div>
    </div>

    <form novalidate @submit.prevent="onSubmit">
      <div class="split">
        <div>
          <section class="card">
            <h2>Perfil personal</h2>
            <div class="formgrid">
              <div class="field">
                <label for="nombres">Nombres *</label>
                <input
                  id="nombres"
                  v-model="form.nombres"
                  :class="{ 'input-invalid': errors.nombres }"
                  @input="errors.nombres = ''"
                />
                <p v-if="errors.nombres" class="field-error">{{ errors.nombres }}</p>
              </div>
              <div class="field">
                <label for="apellidos">Apellidos *</label>
                <input
                  id="apellidos"
                  v-model="form.apellidos"
                  :class="{ 'input-invalid': errors.apellidos }"
                  @input="errors.apellidos = ''"
                />
                <p v-if="errors.apellidos" class="field-error">{{ errors.apellidos }}</p>
              </div>
            </div>
          </section>

          <section class="card" style="margin-top: 18px">
            <h2>Información académica</h2>
            <div class="formgrid">
              <div class="field">
                <label for="facultad">Facultad *</label>
                <select id="facultad" v-model="form.facultad">
                  <option v-for="f in FACULTADES" :key="f" :value="f">{{ f }}</option>
                </select>
                <p v-if="errors.facultad" class="field-error">{{ errors.facultad }}</p>
              </div>
              <div class="field">
                <label for="area">Área de investigación *</label>
                <select id="area" v-model="form.area">
                  <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
                </select>
                <p v-if="errors.area" class="field-error">{{ errors.area }}</p>
              </div>
              <div class="field">
                <label for="tituloAcademico">Título académico</label>
                <input
                  id="tituloAcademico"
                  v-model="form.tituloAcademico"
                  placeholder="Ej. Mgtr. en Ingeniería de Software"
                  :class="{ 'input-invalid': errors.tituloAcademico }"
                  @input="errors.tituloAcademico = ''"
                />
                <p v-if="errors.tituloAcademico" class="field-error">
                  {{ errors.tituloAcademico }}
                </p>
              </div>
              <div class="field">
                <label for="orcid">ORCID</label>
                <input
                  id="orcid"
                  v-model="form.orcid"
                  placeholder="0000-0000-0000-0000"
                  :class="{ 'input-invalid': errors.orcid }"
                  @input="errors.orcid = ''"
                />
                <p v-if="errors.orcid" class="field-error">{{ errors.orcid }}</p>
              </div>
              <div class="field full">
                <label for="bio">Sobre mí ({{ cleanText(form.bio).length }}/500)</label>
                <textarea
                  id="bio"
                  v-model="form.bio"
                  rows="5"
                  :class="{ 'input-invalid': errors.bio }"
                  @input="errors.bio = ''"
                />
                <p v-if="errors.bio" class="field-error">{{ errors.bio }}</p>
              </div>
            </div>
          </section>
        </div>

        <aside>
          <section class="card">
            <h2>Correo y seguridad</h2>
            <label for="accountEmail">Correo institucional</label>
            <input id="accountEmail" :value="state.sesion?.correo || ''" disabled />
            <p class="hint">
              Los cambios de perfil y preferencias se guardan en <code>localStorage</code>.
            </p>
          </section>

          <section class="card" style="margin-top: 18px">
            <h2>Preferencias</h2>
            <label class="check">
              <input v-model="prefs.notificaciones" type="checkbox" />
              Recibir notificaciones de revisión
            </label>
            <label class="check">
              <input v-model="prefs.visible" type="checkbox" />
              Perfil visible en el directorio
            </label>
            <label class="check">
              <input v-model="prefs.resumen" type="checkbox" />
              Resumen semanal por correo
            </label>
          </section>

          <section class="card" style="margin-top: 18px">
            <h2>Respaldo en formato JSON</h2>
            <p class="hint">
              Exporta o restaura tus publicaciones e investigadores almacenados localmente en JSON.
            </p>
            <div class="btn-group" style="margin-top: 12px">
              <button class="btn" type="button" @click="downloadBackupJson">
                ↓ Exportar respaldo JSON
              </button>
              <label class="btn" style="margin: 0; cursor: pointer">
                ↑ Importar JSON
                <input
                  ref="jsonInput"
                  accept="application/json,.json"
                  type="file"
                  style="display: none"
                  @change="onImportJsonChange"
                />
              </label>
              <button class="btn danger" type="button" @click="onResetDemo">
                Restaurar datos base
              </button>
            </div>
          </section>
        </aside>
      </div>

      <div style="display: flex; justify-content: flex-end; margin-top: 20px">
        <button class="btn primary" type="submit">Guardar cambios</button>
      </div>
    </form>
  </AppLayout>
</template>
