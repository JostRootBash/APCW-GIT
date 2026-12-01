import { computed, reactive } from 'vue'
import {
  DEMO_ADMIN,
  DEMO_DOCENTE,
  SEED_PUBLICATIONS,
  SEED_RESEARCHERS,
} from '@/data/seed'
import { normalizeRol } from '@/utils/roles'
import { todayISO } from '@/utils/format'

const PREFIX = 'uleam_'
const DATA_VERSION = 2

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

function normalizePublicacion(p) {
  return {
    observacion: '',
    propietario: '',
    revisadoPor: '',
    fechaRevision: '',
    ...p,
  }
}

function ensureData() {
  const version = load('data_version', 1)

  if (!localStorage.getItem(PREFIX + 'publicaciones') || version < DATA_VERSION) {
    save('publicaciones', SEED_PUBLICATIONS.map(normalizePublicacion))
    save('data_version', DATA_VERSION)
  }

  if (!localStorage.getItem(PREFIX + 'investigadores')) {
    save('investigadores', SEED_RESEARCHERS)
  }
}

ensureData()

const state = reactive({
  publicaciones: load('publicaciones', SEED_PUBLICATIONS).map(normalizePublicacion),
  investigadores: load('investigadores', SEED_RESEARCHERS),
  usuarios: load('usuarios', []),
  sesion: load('sesion', null),
  preferencias: load('preferencias', {}),
  toastMessage: '',
  toastTimer: null,
})

if (state.sesion) {
  state.sesion = {
    ...state.sesion,
    rol: normalizeRol(state.sesion),
  }
}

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
  const isAdmin = computed(() => normalizeRol(state.sesion) === 'Administrador')
  const rolActual = computed(() => normalizeRol(state.sesion))

  const misPublicaciones = computed(() => {
    const correo = state.sesion?.correo
    if (!correo) return []
    return state.publicaciones.filter((p) => p.propietario === correo)
  })

  function showToast(mensaje) {
    state.toastMessage = mensaje
    if (state.toastTimer) clearTimeout(state.toastTimer)
    state.toastTimer = setTimeout(() => {
      state.toastMessage = ''
      state.toastTimer = null
    }, 3200)
  }

  function setSesion(usuario) {
    state.sesion = {
      ...usuario,
      rol: normalizeRol(usuario),
      vinculacion: usuario.vinculacion || normalizeRol(usuario),
    }
    persistSesion()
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
    setSesion(datos)
    if (recordar) {
      document.cookie = 'uleam_recordar=1;max-age=604800;path=/;SameSite=Lax'
    }
    return true
  }

  function loginDemo(tipo = 'admin') {
    setSesion(tipo === 'docente' ? DEMO_DOCENTE : DEMO_ADMIN)
  }

  function register(datos) {
    const correo = datos.correo.trim().toLowerCase()
    if (state.usuarios.some((u) => u.correo === correo)) {
      showToast('Ese correo ya está registrado.')
      return false
    }

    const rol = normalizeRol({ vinculacion: datos.vinculacion, rol: datos.rol })
    if (rol === 'Administrador') {
      showToast('El rol Administrador no se registra aquí. Usa el modo demostración.')
      return false
    }

    const nuevo = {
      ...datos,
      correo,
      rol,
      vinculacion: datos.vinculacion || rol,
    }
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
    state.sesion = {
      ...state.sesion,
      ...datos,
      rol: normalizeRol({ ...state.sesion, ...datos }),
    }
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
      if (index < 0) return

      const actual = state.publicaciones[index]
      const actualizado = {
        ...actual,
        ...datos,
        id: actual.id,
        propietario: actual.propietario || state.sesion?.correo || '',
      }

      // Docente/estudiante no cambian el flujo administrativo; al corregir vuelve a revisión.
      if (!isAdmin.value) {
        actualizado.estado =
          actual.estado === 'Observada' || actual.estado === 'En revisión'
            ? 'En revisión'
            : actual.estado
        actualizado.observacion = actual.observacion || ''
        actualizado.revisadoPor = actual.revisadoPor || ''
        actualizado.fechaRevision = actual.fechaRevision || ''
      }

      state.publicaciones[index] = normalizePublicacion(actualizado)
    } else {
      const nueva = normalizePublicacion({
        ...datos,
        estado: 'En revisión',
        propietario: state.sesion?.correo || '',
        observacion: '',
        revisadoPor: '',
        fechaRevision: '',
      })
      state.publicaciones.unshift(nueva)
    }

    persistPublicaciones()
    showToast('Publicación guardada correctamente')
  }

  function revisarPublicacion(id, { estado, observacion = '' }) {
    if (!isAdmin.value) {
      showToast('Solo el administrador puede revisar publicaciones.')
      return false
    }

    if (!['Aprobada', 'En revisión', 'Observada'].includes(estado)) {
      showToast('Estado de revisión no válido.')
      return false
    }

    if (estado === 'Observada' && !String(observacion).trim()) {
      showToast('Debes indicar una justificación para marcarla como Observada.')
      return false
    }

    const index = state.publicaciones.findIndex((p) => p.id === id)
    if (index < 0) {
      showToast('Publicación no encontrada.')
      return false
    }

    state.publicaciones[index] = {
      ...state.publicaciones[index],
      estado,
      observacion: estado === 'Observada' ? String(observacion).trim() : '',
      revisadoPor: state.sesion?.correo || '',
      fechaRevision: todayISO(),
    }
    persistPublicaciones()
    showToast(`Estado actualizado a «${estado}»`)
    return true
  }

  function deletePublicacion(id) {
    state.publicaciones = state.publicaciones.filter((p) => p.id !== id)
    persistPublicaciones()
    showToast('Publicación eliminada')
  }

  return {
    state,
    isAuthenticated,
    isAdmin,
    rolActual,
    misPublicaciones,
    showToast,
    login,
    loginDemo,
    register,
    logout,
    updateSesion,
    updatePreferencias,
    getPublicacion,
    savePublicacion,
    revisarPublicacion,
    deletePublicacion,
  }
}
