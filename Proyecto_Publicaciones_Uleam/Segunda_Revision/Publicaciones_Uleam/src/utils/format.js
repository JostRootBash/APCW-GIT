export { isValidDoi, isValidPassword, isValidUleamEmail } from './validators.js'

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
