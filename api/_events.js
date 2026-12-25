// Eventos públicos desde el backend, para las funciones de esta carpeta
const API_URL = process.env.VITE_API_URL || 'https://insightful-reprieve-production.up.railway.app/api/v1'

export async function fetchEvents() {
  const res = await fetch(`${API_URL}/events/`, { signal: AbortSignal.timeout(6000) })
  if (!res.ok) throw new Error(`Backend respondió ${res.status}`)
  return res.json()
}

export const escapeHtml = (text) => String(text ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
