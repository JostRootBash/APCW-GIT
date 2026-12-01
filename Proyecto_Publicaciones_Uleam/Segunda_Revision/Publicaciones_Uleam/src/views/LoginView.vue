<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUleamStore } from '@/stores/uleam'

const router = useRouter()
const { login, loginDemo } = useUleamStore()

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)

function onSubmit() {
  if (login(email.value, password.value, remember.value)) {
    router.push({ name: 'inicio' })
  }
}

function onDemo(tipo) {
  loginDemo(tipo)
  router.push({ name: 'inicio' })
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
      <p>Un espacio para visibilizar la producción científica de nuestra comunidad universitaria.</p>
      <p class="hint" style="margin-top: 40px">Manta, Manabí · Ecuador</p>
    </section>

    <section class="auth-right">
      <div class="auth-box">
        <p style="color: var(--green)">♧ PORTAL ACADÉMICO ULEAM</p>
        <h1>Gestión de Publicaciones Científicas</h1>
        <p class="hint">Bienvenido. Ingresa con tu cuenta institucional.</p>

        <form @submit.prevent="onSubmit">
          <div class="field">
            <label for="email">Correo institucional</label>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="usuario@uleam.edu.ec"
              required
            />
          </div>
          <div class="field">
            <label for="password">Contraseña</label>
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              minlength="8"
              required
            />
          </div>
          <p>
            <button class="btn" type="button" @click="showPassword = !showPassword">
              Mostrar / ocultar contraseña
            </button>
          </p>
          <label class="check">
            <input v-model="remember" type="checkbox" />
            Recordar sesión (cookie de demostración)
          </label>
          <p>
            <button class="btn primary" type="submit">Iniciar sesión</button>
          </p>
        </form>

        <div class="auth-links">
          <RouterLink to="/registro">Crear cuenta (Estudiante / Docente)</RouterLink>
          <button class="btn" type="button" @click="onDemo('admin')">
            Entrar como Administrador (demo)
          </button>
          <button class="btn" type="button" @click="onDemo('docente')">
            Entrar como Docente (demo)
          </button>
          <p class="hint">
            El administrador revisa estados. Docentes y estudiantes publican y corrigen
            observaciones.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
