export function normalizeRol(usuario) {
  if (!usuario) return 'Estudiante'
  if (usuario.rol) return usuario.rol

  const vinculo = String(usuario.vinculacion || '').toLowerCase()
  if (vinculo.includes('admin')) return 'Administrador'
  if (vinculo.includes('docente') || vinculo.includes('investigador')) return 'Docente'
  return 'Estudiante'
}

export function isAdminUser(usuario) {
  return normalizeRol(usuario) === 'Administrador'
}

export function isOwner(publicacion, usuario) {
  if (!publicacion || !usuario?.correo) return false
  return publicacion.propietario === usuario.correo
}

export function canEditPublicacion(publicacion, usuario) {
  if (!usuario || !publicacion) return false
  if (isAdminUser(usuario)) return true
  if (!isOwner(publicacion, usuario)) return false
  return publicacion.estado === 'En revisión' || publicacion.estado === 'Observada'
}

export function canDeletePublicacion(publicacion, usuario) {
  if (!usuario || !publicacion) return false
  if (isAdminUser(usuario)) return true
  return isOwner(publicacion, usuario) && publicacion.estado !== 'Aprobada'
}

export function canReviewPublicacion(usuario) {
  return isAdminUser(usuario)
}
