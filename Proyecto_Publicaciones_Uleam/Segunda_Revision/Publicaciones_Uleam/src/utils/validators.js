function currentTodayISO() {
  return new Date().toLocaleDateString('en-CA')
}

export function cleanText(value) {
  return String(value ?? '').trim()
}

export function isRequired(value, minLength = 1) {
  return cleanText(value).length >= minLength
}

export function isValidPersonName(value) {
  const text = cleanText(value)
  if (text.length < 2 || text.length > 80) return false
  return /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]+$/.test(text)
}

export function isValidEcuadorianCedula(cedula) {
  const digits = cleanText(cedula)
  if (!/^\d{10}$/.test(digits)) return false

  const provincia = Number(digits.slice(0, 2))
  if (!((provincia >= 1 && provincia <= 24) || provincia === 30)) return false

  const tercerDigito = Number(digits[2])
  if (tercerDigito >= 6) return false

  const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2]
  let suma = 0
  for (let i = 0; i < 9; i += 1) {
    let valor = Number(digits[i]) * coeficientes[i]
    if (valor >= 10) valor -= 9
    suma += valor
  }
  const verificador = (10 - (suma % 10)) % 10
  return verificador === Number(digits[9])
}

export function isValidUleamEmail(correo) {
  return /^[^\s@]+@(live\.)?uleam\.edu\.ec$/i.test(cleanText(correo))
}

export function isValidPassword(password) {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(String(password ?? ''))
}

export function isValidDoi(doi) {
  const value = cleanText(doi)
  if (!value) return true
  return /^10\.\d{4,9}\/\S+$/.test(value)
}

export function isValidOrcid(orcid) {
  const value = cleanText(orcid)
  if (!value) return true
  return /^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/.test(value)
}

export function isValidPublicationDate(fecha) {
  const value = cleanText(fecha)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(`${value}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return false
  const [y, m, d] = value.split('-').map(Number)
  if (parsed.getFullYear() !== y || parsed.getMonth() + 1 !== m || parsed.getDate() !== d) {
    return false
  }
  return y >= 1990 && value <= currentTodayISO()
}

export function isValidKeywords(palabras) {
  const items = cleanText(palabras)
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter(Boolean)
  return items.length >= 2 && items.every((item) => item.length >= 2)
}

export function isValidPdfFile(file) {
  if (!file) return true
  const isPdf = file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf'
  return isPdf && file.size > 0 && file.size <= 20 * 1048576
}
