import { computed, reactive } from 'vue'
import { SEED_PUBLICATIONS, SEED_RESEARCHERS } from '@/data/seed'

const PREFIX = 'uleam_'

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function save(key, value) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value))
}

if (!localStorage.getItem(PREFIX + 'publicaciones')) {
  save('publicaciones', SEED_PUBLICATIONS)
}
if (!localStorage.getItem(PREFIX + 'investigadores')) {
  save('investigadores', SEED_RESEARCHERS)
}

const state = reactive({
  publicaciones: load('publicaciones', SEED_PUBLICATIONS),
  investigadores: load('investigadores', SEED_RESEARCHERS),
  usuarios: load('usuarios', []),
  sesion: load('sesion', null),
  preferencias: load('preferencias', {}),
  toastMessage: '',
  toastTimer: null,
})

function persistPublicaciones() {
  save('publicaciones', state.publicaciones)
}

function persistUsuarios() {
  save('usuarios', state.usuarios)
}

function persistSesion() {
  save('sesion', state.sesion)
}

function persistPreferencias() {
  save('preferencias', state.preferencias)
}

export function useUleamStore() {
  const isAuthenticated = computed(() => Boolean(state.sesion))

  function showToast(mensaje) {
    state.toastMessage = mensaje
    if (state.toastTimer) clearTimeout(state.toastTimer)
    state.toastTimer = setTimeout(() => {
      state.toastMessage = ''
      state.toastTimer = null
    }, 3200)
  }

  function login(correo, password, recordar = false) {
    const usuario = state.usuarios.find(
      (u) => u.correo === correo.trim().toLowerCase() && u.password === password,
    )
    if (!usuario) {
      showToast('Correo o contraseña incorrectos. Regístrate o utiliza el modo demostración.')
      return false
    }
    const { password: _, ...datos } = usuario
    state.sesion = datos
    persistSesion()
    if (recordar) {
      document.cookie = 'uleam_recordar=1;max-age=604800;path=/;SameSite=Lax'
    }
    return true
  }

  function loginDemo() {
    state.sesion = {
      nombres: 'María',
      apellidos: 'Cedeño',
      correo: 'maria.cedeno@uleam.edu.ec',
      facultad: 'FCVT',
      area: 'Tecnología',
      vinculacion: 'Administradora',
    }
    persistSesion()
  }

  function register(datos) {
    const correo = datos.correo.trim().toLowerCase()
    if (state.usuarios.some((u) => u.correo === correo)) {
      showToast('Ese correo ya está registrado.')
      return false
    }
    const nuevo = { ...datos, correo }
    delete nuevo.confirmar
    delete nuevo.terminos
    state.usuarios.push(nuevo)
    persistUsuarios()
    showToast('Cuenta creada. Ahora inicia sesión.')
    return true
  }

  function logout() {
    state.sesion = null
    persistSesion()
    document.cookie = 'uleam_recordar=;max-age=0;path=/'
  }

  function updateSesion(datos) {
    state.sesion = { ...state.sesion, ...datos }
    persistSesion()
  }

  function updatePreferencias(prefs) {
    state.preferencias = { ...prefs }
    persistPreferencias()
  }

  function getPublicacion(id) {
    return state.publicaciones.find((p) => p.id === id) || null
  }

  function savePublicacion(datos, idExistente = null) {
    if (idExistente) {
      const index = state.publicaciones.findIndex((p) => p.id === idExistente)
      if (index >= 0) {
        state.publicaciones[index] = { ...state.publicaciones[index], ...datos }
      }
    } else {
      state.publicaciones.unshift(datos)
    }
    persistPublicaciones()
    showToast('Publicación guardada correctamente')
  }

  function deletePublicacion(id) {
    state.publicaciones = state.publicaciones.filter((p) => p.id !== id)
    persistPublicaciones()
    showToast('Publicación eliminada')
  }

  return {
    state,
    isAuthenticated,
    showToast,
    login,
    loginDemo,
    register,
    logout,
    updateSesion,
    updatePreferencias,
    getPublicacion,
    savePublicacion,
    deletePublicacion,
  }
}
