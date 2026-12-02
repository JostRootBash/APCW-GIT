import { computed, reactive } from 'vue'
import {
  AREAS,
  DEMO_ADMIN,
  DEMO_DOCENTE,
  ESTADOS_PUB,
  FACULTADES,
  SEED_PUBLICATIONS,
  SEED_RESEARCHERS,
} from '@/data/seed'
import { normalizeRol } from '@/utils/roles'
import { todayISO } from '@/utils/format'

const PREFIX = 'uleam_'
const DATA_VERSION = 3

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
    revista: '',
    doi: '',
    archivo: '',
    ...p,
  }
}

function normalizeInvestigador(r) {
  return {
    orcid: '',
    tituloAcademico: '',
    publicaciones: 0,
    estado: 'Activo',
    ...r,
  }
}

function ensureData() {
  const version = load('data_version', 1)
  const storedPubs = load('publicaciones', null)

  if (!Array.isArray(storedPubs)) {
    save('publicaciones', SEED_PUBLICATIONS.map(normalizePublicacion))
  } else if (version < DATA_VERSION) {
    const existingIds = new Set(storedPubs.map((p) => p.id))
    const merged = [
      ...storedPubs.map(normalizePublicacion),
      ...SEED_PUBLICATIONS.filter((p) => !existingIds.has(p.id)).map(normalizePublicacion),
    ]
    save('publicaciones', merged)
  }

  const storedRes = load('investigadores', null)
  if (!Array.isArray(storedRes)) {
    save('investigadores', SEED_RESEARCHERS.map(normalizeInvestigador))
  } else if (version < DATA_VERSION) {
    const byEmail = new Map(SEED_RESEARCHERS.map((r) => [r.correo, r]))
    const mergedRes = storedRes.map((r) =>
      normalizeInvestigador({ ...(byEmail.get(r.correo) || {}), ...r }),
    )
    save('investigadores', mergedRes)
  }

  if (version < DATA_VERSION) {
    save('data_version', DATA_VERSION)
  }
}

ensureData()

const state = reactive({
  publicaciones: load('publicaciones', SEED_PUBLICATIONS).map(normalizePublicacion),
  investigadores: load('investigadores', SEED_RESEARCHERS).map(normalizeInvestigador),
  usuarios: load('usuarios', []),
  sesion: load('sesion', null),
  preferencias: load('preferencias', {
    notificaciones: true,
    visible: true,
    resumen: false,
  }),
  reportFilters: load('report_filters', { from: '2021', to: String(new Date().getFullYear()), area: '' }),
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

function persistInvestigadores() {
  save('investigadores', state.investigadores)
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

function persistReportFilters() {
  save('report_filters', state.reportFilters)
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
    const email = correo.trim().toLowerCase()
    const usuario = state.usuarios.find((u) => u.correo === email && u.password === password)
    if (!usuario) {
      showToast('Correo o contraseña incorrectos. Regístrate o utiliza el modo demostración.')
      return false
    }
    const { password: _, ...datos } = usuario
    setSesion(datos)
    if (recordar) {
      document.cookie = 'uleam_recordar=1;max-age=604800;path=/;SameSite=Lax'
    } else {
      document.cookie = 'uleam_recordar=;max-age=0;path=/'
    }
    return true
  }

  function loginDemo(tipo = 'admin') {
    setSesion(tipo === 'docente' ? DEMO_DOCENTE : DEMO_ADMIN)
  }

  function upsertResearcherFromUser(usuario, visible = true) {
    if (!usuario?.correo) return
    const correo = usuario.correo.trim().toLowerCase()
    const nombre = `${usuario.nombres || ''} ${usuario.apellidos || ''}`.trim() || correo
    const index = state.investigadores.findIndex((r) => r.correo === correo)

    if (index >= 0) {
      state.investigadores[index] = normalizeInvestigador({
        ...state.investigadores[index],
        nombre,
        facultad: usuario.facultad || state.investigadores[index].facultad,
        area: usuario.area || state.investigadores[index].area,
        orcid: usuario.orcid ?? state.investigadores[index].orcid,
        tituloAcademico: usuario.tituloAcademico ?? state.investigadores[index].tituloAcademico,
        estado: visible ? 'Activo' : 'Inactivo',
      })
    } else if (visible) {
      state.investigadores.unshift(
        normalizeInvestigador({
          nombre,
          facultad: usuario.facultad || 'FCVT',
          area: usuario.area || 'Tecnología',
          publicaciones: state.publicaciones.filter((p) => p.propietario === correo).length,
          estado: 'Activo',
          correo,
          orcid: usuario.orcid || '',
          tituloAcademico: usuario.tituloAcademico || '',
        }),
      )
    }
    persistInvestigadores()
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
      nombres: datos.nombres.trim(),
      apellidos: datos.apellidos.trim(),
      cedula: datos.cedula.trim(),
      correo,
      rol,
      vinculacion: datos.vinculacion || rol,
    }
    delete nuevo.confirmar
    delete nuevo.terminos

    state.usuarios.push(nuevo)
    persistUsuarios()
    upsertResearcherFromUser(nuevo, true)
    showToast('Cuenta creada. Ahora inicia sesión.')
    return true
  }

  function logout() {
    state.sesion = null
    persistSesion()
    document.cookie = 'uleam_recordar=;max-age=0;path=/'
  }

  function updateSesion(datos) {
    const actualizada = {
      ...state.sesion,
      ...datos,
      rol: normalizeRol({ ...state.sesion, ...datos }),
    }
    state.sesion = actualizada
    persistSesion()

    // Sincronizar también en el registro local de usuarios para mantener cambios tras cerrar sesión
    const userIndex = state.usuarios.findIndex((u) => u.correo === actualizada.correo)
    if (userIndex >= 0) {
      state.usuarios[userIndex] = {
        ...state.usuarios[userIndex],
        ...datos,
      }
      persistUsuarios()
    }
  }

  function updatePreferencias(prefs) {
    state.preferencias = { ...prefs }
    persistPreferencias()
    if (state.sesion) {
      upsertResearcherFromUser(state.sesion, Boolean(prefs.visible))
    }
  }

  function updateReportFilters(filters) {
    state.reportFilters = { ...filters }
    persistReportFilters()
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
      const propietario = state.sesion?.correo || ''
      const nueva = normalizePublicacion({
        ...datos,
        estado: 'En revisión',
        propietario,
        observacion: '',
        revisadoPor: '',
        fechaRevision: '',
      })
      state.publicaciones.unshift(nueva)

      const resIndex = state.investigadores.findIndex((r) => r.correo === propietario)
      if (resIndex >= 0) {
        state.investigadores[resIndex] = {
          ...state.investigadores[resIndex],
          publicaciones: Number(state.investigadores[resIndex].publicaciones || 0) + 1,
        }
        persistInvestigadores()
      }
    }

    persistPublicaciones()
    showToast('Publicación guardada correctamente')
  }

  function revisarPublicacion(id, { estado, observacion = '' }) {
    if (!isAdmin.value) {
      showToast('Solo el administrador puede revisar publicaciones.')
      return false
    }

    if (!ESTADOS_PUB.includes(estado)) {
      showToast('Estado de revisión no válido.')
      return false
    }

    if (estado === 'Observada' && String(observacion).trim().length < 10) {
      showToast('Debes indicar una justificación de al menos 10 caracteres.')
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

  function saveInvestigador(datos, correoOriginal = null) {
    if (!isAdmin.value) {
      showToast('Solo el administrador puede gestionar el directorio de investigadores.')
      return false
    }
    const correo = datos.correo.trim().toLowerCase()
    const targetCorreo = correoOriginal ? correoOriginal.trim().toLowerCase() : correo
    const existingIdx = state.investigadores.findIndex((r) => r.correo === targetCorreo)

    if (!correoOriginal && existingIdx >= 0) {
      showToast('Ya existe un investigador registrado con ese correo institucional.')
      return false
    }

    const payload = normalizeInvestigador({
      nombre: datos.nombre.trim(),
      correo,
      facultad: FACULTADES.includes(datos.facultad) ? datos.facultad : 'FCVT',
      area: AREAS.includes(datos.area) ? datos.area : 'Tecnología',
      publicaciones: Number(datos.publicaciones || 0),
      estado: datos.estado === 'Inactivo' ? 'Inactivo' : 'Activo',
      orcid: (datos.orcid || '').trim(),
      tituloAcademico: (datos.tituloAcademico || '').trim(),
    })

    if (existingIdx >= 0) {
      state.investigadores[existingIdx] = payload
    } else {
      state.investigadores.unshift(payload)
    }

    persistInvestigadores()
    showToast(correoOriginal ? 'Investigador actualizado' : 'Investigador registrado correctamente')
    return true
  }

  function toggleInvestigadorEstado(correo) {
    if (!isAdmin.value) {
      showToast('Solo el administrador puede cambiar el estado del investigador.')
      return false
    }
    const index = state.investigadores.findIndex((r) => r.correo === correo)
    if (index < 0) return false
    const nuevoEstado = state.investigadores[index].estado === 'Activo' ? 'Inactivo' : 'Activo'
    state.investigadores[index] = {
      ...state.investigadores[index],
      estado: nuevoEstado,
    }
    persistInvestigadores()
    showToast(`Investigador marcado como ${nuevoEstado}`)
    return true
  }

  function exportRepositoryJson() {
    return JSON.stringify(
      {
        sistema: 'Publicaciones Científicas ULEAM',
        version: DATA_VERSION,
        exportadoEn: new Date().toISOString(),
        publicaciones: state.publicaciones,
        investigadores: state.investigadores,
      },
      null,
      2,
    )
  }

  function importRepositoryJson(rawText) {
    try {
      const parsed = JSON.parse(rawText)
      const pubs = Array.isArray(parsed) ? parsed : parsed?.publicaciones
      if (!Array.isArray(pubs) || !pubs.length) {
        showToast('El archivo JSON no contiene un arreglo válido de publicaciones.')
        return false
      }

      const validPubs = pubs.filter(
        (p) =>
          p &&
          typeof p.id === 'string' &&
          typeof p.titulo === 'string' &&
          typeof p.autores === 'string' &&
          typeof p.fecha === 'string',
      )

      if (!validPubs.length) {
        showToast('Las publicaciones del archivo JSON no cumplen con la estructura esperada.')
        return false
      }

      state.publicaciones = validPubs.map((p) =>
        normalizePublicacion({
          ...p,
          area: AREAS.includes(p.area) ? p.area : 'Tecnología',
          estado: ESTADOS_PUB.includes(p.estado) ? p.estado : 'En revisión',
        }),
      )
      persistPublicaciones()

      if (Array.isArray(parsed?.investigadores) && parsed.investigadores.length) {
        const validRes = parsed.investigadores.filter(
          (r) => r && typeof r.nombre === 'string' && typeof r.correo === 'string',
        )
        if (validRes.length) {
          state.investigadores = validRes.map(normalizeInvestigador)
          persistInvestigadores()
        }
      }

      showToast(`Datos JSON importados (${state.publicaciones.length} publicaciones).`)
      return true
    } catch {
      showToast('Archivo JSON inválido. Verifica su formato.')
      return false
    }
  }

  function resetDemoData() {
    state.publicaciones = SEED_PUBLICATIONS.map(normalizePublicacion)
    state.investigadores = SEED_RESEARCHERS.map(normalizeInvestigador)
    persistPublicaciones()
    persistInvestigadores()
    save('data_version', DATA_VERSION)
    showToast('Datos semilla JSON restaurados correctamente.')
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
    updateReportFilters,
    getPublicacion,
    savePublicacion,
    revisarPublicacion,
    deletePublicacion,
    saveInvestigador,
    toggleInvestigadorEstado,
    exportRepositoryJson,
    importRepositoryJson,
    resetDemoData,
  }
}
