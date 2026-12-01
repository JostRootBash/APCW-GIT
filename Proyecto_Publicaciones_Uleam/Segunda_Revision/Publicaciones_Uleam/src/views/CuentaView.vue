<script setup>
import { onMounted, reactive } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { AREAS, FACULTADES } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'

const { state, updateSesion, updatePreferencias, showToast } = useUleamStore()

const form = reactive({
  nombres: '',
  apellidos: '',
  facultad: 'FCVT',
  area: 'Tecnología',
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

function onSubmit() {
  updateSesion({ ...form })
  updatePreferencias({ ...prefs })
  showToast('Cambios guardados')
}
</script>

<template>
  <AppLayout title="Cuenta">
    <div class="heading">
      <div>
        <h1>Configuración de cuenta</h1>
        <p>Mantén tu información actualizada y gestiona tus preferencias.</p>
      </div>
    </div>

    <form @submit.prevent="onSubmit">
      <div class="split">
        <div>
          <section class="card">
            <h2>Perfil personal</h2>
            <div class="formgrid">
              <div class="field">
                <label for="nombres">Nombres</label>
                <input id="nombres" v-model="form.nombres" required />
              </div>
              <div class="field">
                <label for="apellidos">Apellidos</label>
                <input id="apellidos" v-model="form.apellidos" required />
              </div>
            </div>
          </section>

          <section class="card" style="margin-top: 18px">
            <h2>Información académica</h2>
            <div class="formgrid">
              <div class="field">
                <label for="facultad">Facultad</label>
                <select id="facultad" v-model="form.facultad">
                  <option v-for="f in FACULTADES" :key="f" :value="f">{{ f }}</option>
                </select>
              </div>
              <div class="field">
                <label for="area">Área de investigación</label>
                <select id="area" v-model="form.area">
                  <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
                </select>
              </div>
              <div class="field">
                <label for="tituloAcademico">Título académico</label>
                <input id="tituloAcademico" v-model="form.tituloAcademico" />
              </div>
              <div class="field">
                <label for="orcid">ORCID</label>
                <input
                  id="orcid"
                  v-model="form.orcid"
                  pattern="[0-9X]{4}-[0-9X]{4}-[0-9X]{4}-[0-9X]{4}"
                  placeholder="0000-0000-0000-0000"
                />
              </div>
              <div class="field full">
                <label for="bio">Sobre mí</label>
                <textarea id="bio" v-model="form.bio" rows="5" />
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
              Este prototipo no verifica correos ni permite cambiar contraseñas.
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
        </aside>
      </div>

      <div style="display: flex; justify-content: flex-end; margin-top: 20px">
        <button class="btn primary" type="submit">Guardar cambios</button>
      </div>
    </form>
  </AppLayout>
</template>
