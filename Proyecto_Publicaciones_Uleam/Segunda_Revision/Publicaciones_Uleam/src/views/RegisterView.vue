<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { AREAS, FACULTADES } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import { isValidPassword, isValidUleamEmail } from '@/utils/format'

const router = useRouter()
const { register, showToast } = useUleamStore()

const form = reactive({
  nombres: '',
  apellidos: '',
  cedula: '',
  vinculacion: 'Estudiante',
  facultad: 'FCVT',
  area: 'Tecnología',
  correo: '',
  password: '',
  confirmar: '',
  terminos: false,
})

function onSubmit() {
  const correo = form.correo.trim().toLowerCase()

  if (!isValidUleamEmail(correo)) {
    showToast('Usa un correo institucional ULEAM válido.')
    return
  }
  if (!isValidPassword(form.password)) {
    showToast('La contraseña necesita 8 caracteres, mayúscula, minúscula y número.')
    return
  }
  if (form.password !== form.confirmar) {
    showToast('Las contraseñas no coinciden.')
    return
  }
  if (!form.terminos) {
    showToast('Debes aceptar los términos.')
    return
  }

  if (register({ ...form, correo, rol: form.vinculacion })) {
    setTimeout(() => router.push({ name: 'login' }), 900)
  }
}
</script>

<template>
  <div class="auth">
    <section class="auth-left">
      <div class="brand">
        ULEAM
        <small>Universidad Laica Eloy Alfaro de Manabí</small>
      </div>
      <h1>
        El conocimiento crece
        <br />
        cuando se comparte.
      </h1>
      <p>Investigación · Innovación · Conocimiento</p>
    </section>

    <section class="auth-right">
      <div class="auth-box" style="max-width: 580px">
        <p style="color: var(--green)">♧ PORTAL ACADÉMICO ULEAM</p>
        <h1>Crea tu cuenta institucional</h1>
        <p class="hint">Completa tus datos personales y académicos.</p>

        <form @submit.prevent="onSubmit">
          <div class="formgrid">
            <div class="field">
              <label>Nombres *</label>
              <input v-model="form.nombres" required />
            </div>
            <div class="field">
              <label>Apellidos *</label>
              <input v-model="form.apellidos" required />
            </div>
            <div class="field">
              <label>Cédula o identificación *</label>
              <input
                v-model="form.cedula"
                maxlength="10"
                pattern="[0-9]{10}"
                title="10 dígitos"
                required
              />
            </div>
            <div class="field">
              <label>Vinculación *</label>
              <select v-model="form.vinculacion">
                <option>Estudiante</option>
                <option>Docente</option>
              </select>
              <p class="hint">El Administrador no se registra aquí; usa el acceso demo.</p>
            </div>
            <div class="field">
              <label>Facultad *</label>
              <select v-model="form.facultad">
                <option v-for="f in FACULTADES" :key="f">{{ f }}</option>
              </select>
            </div>
            <div class="field">
              <label>Área de investigación *</label>
              <select v-model="form.area">
                <option v-for="a in AREAS" :key="a">{{ a }}</option>
              </select>
            </div>
            <div class="field full">
              <label>Correo institucional *</label>
              <input
                v-model="form.correo"
                type="email"
                placeholder="usuario@live.uleam.edu.ec"
                required
              />
              <p class="hint">Solo se acepta correo institucional de ULEAM.</p>
            </div>
            <div class="field">
              <label>Contraseña *</label>
              <input v-model="form.password" type="password" minlength="8" required />
            </div>
            <div class="field">
              <label>Confirmar contraseña *</label>
              <input v-model="form.confirmar" type="password" required />
            </div>
          </div>

          <p class="hint">Mínimo 8 caracteres, una mayúscula, una minúscula y un número.</p>
          <label class="check">
            <input v-model="form.terminos" type="checkbox" />
            Acepto los términos de uso de este prototipo académico.
          </label>
          <p>
            <button class="btn primary" type="submit">Crear cuenta</button>
          </p>
        </form>

        <div class="auth-links">
          <RouterLink to="/">¿Ya tienes una cuenta? Iniciar sesión</RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>
