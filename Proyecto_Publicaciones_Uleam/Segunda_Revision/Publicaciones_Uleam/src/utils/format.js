export function formatDate(fecha) {
  if (!fecha) return 'Sin fecha'
  const partes = String(fecha).split('-')
  return partes.length === 3 ? `${partes[2]}/${partes[1]}/${partes[0]}` : fecha
}

export function statusClass(estado) {
  if (estado === 'En revisión') return 'revision'
  if (estado === 'Observada' || estado === 'Inactivo') return 'observada'
  return ''
}

export function initials(nombres = '', apellidos = '') {
  return `${nombres?.[0] || ''}${apellidos?.[0] || ''}`.toUpperCase() || 'U'
}

export function todayISO() {
  return new Date().toLocaleDateString('en-CA')
}

export function isValidDoi(doi) {
  if (!doi) return true
  return /^10\.\d{4,9}\/.+/.test(doi)
}

export function isValidUleamEmail(correo) {
  return /^[^\s@]+@(live\.)?uleam\.edu\.ec$/i.test(correo)
}

export function isValidPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)
}
