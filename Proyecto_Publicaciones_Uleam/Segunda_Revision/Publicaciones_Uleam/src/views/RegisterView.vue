<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { AREAS, FACULTADES } from '@/data/seed'
import { useUleamStore } from '@/stores/uleam'
import {
  cleanText,
  isValidEcuadorianCedula,
  isValidPassword,
  isValidPersonName,
  isValidUleamEmail,
} from '@/utils/validators'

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

const errors = reactive({
  nombres: '',
  apellidos: '',
  cedula: '',
  vinculacion: '',
  facultad: '',
  area: '',
  correo: '',
  password: '',
  confirmar: '',
  terminos: '',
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
  if (!isValidEcuadorianCedula(form.cedula)) {
    errors.cedula = 'Ingresa una cédula ecuatoriana válida de 10 dígitos.'
  }
  if (!['Estudiante', 'Docente'].includes(form.vinculacion)) {
    errors.vinculacion = 'Selecciona una vinculación válida.'
  }
  if (!FACULTADES.includes(form.facultad)) {
    errors.facultad = 'Selecciona una facultad válida.'
  }
  if (!AREAS.includes(form.area)) {
    errors.area = 'Selecciona un área de investigación válida.'
  }
  if (!isValidUleamEmail(form.correo)) {
    errors.correo = 'Usa un correo institucional @uleam.edu.ec o @live.uleam.edu.ec.'
  }
  if (!isValidPassword(form.password)) {
    errors.password = 'Mínimo 8 caracteres, incluyendo mayúscula, minúscula y número.'
  }
  if (form.confirmar !== form.password || !form.confirmar) {
    errors.confirmar = 'Las contraseñas no coinciden.'
  }
  if (!form.terminos) {
    errors.terminos = 'Debes aceptar los términos de uso del prototipo.'
  }

  return Object.values(errors).every((e) => !e)
}

function onSubmit() {
  if (!validate()) {
    showToast('Corrige los campos señalados en el formulario.')
    return
  }

  const correo = cleanText(form.correo).toLowerCase()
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

        <form novalidate @submit.prevent="onSubmit">
          <div class="formgrid">
            <div class="field">
              <label for="reg-nombres">Nombres *</label>
              <input
                id="reg-nombres"
                v-model="form.nombres"
                :class="{ 'input-invalid': errors.nombres }"
                @input="errors.nombres = ''"
              />
              <p v-if="errors.nombres" class="field-error">{{ errors.nombres }}</p>
            </div>
            <div class="field">
              <label for="reg-apellidos">Apellidos *</label>
              <input
                id="reg-apellidos"
                v-model="form.apellidos"
                :class="{ 'input-invalid': errors.apellidos }"
                @input="errors.apellidos = ''"
              />
              <p v-if="errors.apellidos" class="field-error">{{ errors.apellidos }}</p>
            </div>
            <div class="field">
              <label for="reg-cedula">Cédula o identificación *</label>
              <input
                id="reg-cedula"
                v-model="form.cedula"
                maxlength="10"
                inputmode="numeric"
                placeholder="13xxxxxxxx"
                :class="{ 'input-invalid': errors.cedula }"
                @input="errors.cedula = ''"
              />
              <p v-if="errors.cedula" class="field-error">{{ errors.cedula }}</p>
            </div>
            <div class="field">
              <label for="reg-vinculacion">Vinculación *</label>
              <select
                id="reg-vinculacion"
                v-model="form.vinculacion"
                :class="{ 'input-invalid': errors.vinculacion }"
                @change="errors.vinculacion = ''"
              >
                <option value="Estudiante">Estudiante</option>
                <option value="Docente">Docente</option>
              </select>
              <p v-if="errors.vinculacion" class="field-error">{{ errors.vinculacion }}</p>
              <p class="hint">El Administrador no se registra aquí; usa el acceso demo.</p>
            </div>
            <div class="field">
              <label for="reg-facultad">Facultad *</label>
              <select
                id="reg-facultad"
                v-model="form.facultad"
                :class="{ 'input-invalid': errors.facultad }"
              >
                <option v-for="f in FACULTADES" :key="f" :value="f">{{ f }}</option>
              </select>
              <p v-if="errors.facultad" class="field-error">{{ errors.facultad }}</p>
            </div>
            <div class="field">
              <label for="reg-area">Área de investigación *</label>
              <select
                id="reg-area"
                v-model="form.area"
                :class="{ 'input-invalid': errors.area }"
              >
                <option v-for="a in AREAS" :key="a" :value="a">{{ a }}</option>
              </select>
              <p v-if="errors.area" class="field-error">{{ errors.area }}</p>
            </div>
            <div class="field full">
              <label for="reg-correo">Correo institucional *</label>
              <input
                id="reg-correo"
                v-model="form.correo"
                type="email"
                placeholder="usuario@live.uleam.edu.ec"
                :class="{ 'input-invalid': errors.correo }"
                @input="errors.correo = ''"
              />
              <p v-if="errors.correo" class="field-error">{{ errors.correo }}</p>
              <p class="hint">Solo se acepta correo institucional de ULEAM.</p>
            </div>
            <div class="field">
              <label for="reg-password">Contraseña *</label>
              <input
                id="reg-password"
                v-model="form.password"
                type="password"
                :class="{ 'input-invalid': errors.password }"
                @input="errors.password = ''"
              />
              <p v-if="errors.password" class="field-error">{{ errors.password }}</p>
            </div>
            <div class="field">
              <label for="reg-confirmar">Confirmar contraseña *</label>
              <input
                id="reg-confirmar"
                v-model="form.confirmar"
                type="password"
                :class="{ 'input-invalid': errors.confirmar }"
                @input="errors.confirmar = ''"
              />
              <p v-if="errors.confirmar" class="field-error">{{ errors.confirmar }}</p>
            </div>
          </div>

          <p class="hint">Mínimo 8 caracteres, una mayúscula, una minúscula y un número.</p>
          <label class="check">
            <input v-model="form.terminos" type="checkbox" @change="errors.terminos = ''" />
            Acepto los términos de uso de este prototipo académico.
          </label>
          <p v-if="errors.terminos" class="field-error">{{ errors.terminos }}</p>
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
