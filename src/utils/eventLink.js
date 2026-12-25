// Link propio de cada evento: /evento/<titulo>-<recinto>-<8 primeros caracteres del id>
// Solo los 8 caracteres finales identifican al evento, así que el link sigue
// funcionando aunque después se cambie el título o el recinto.
// Este archivo también lo usan las funciones de /api (no importar nada del navegador).
export const SITE_URL = 'https://www.vanalconciertotransporte.cl'

export const slugify = (text) => String(text || '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 80)
  .replace(/-+$/, '')

export const eventPath = (event) =>
  `/evento/${[slugify(`${event.title} ${event.venue || ''}`), event.id.slice(0, 8)].filter(Boolean).join('-')}`

export const eventUrl = (event) => SITE_URL + eventPath(event)

export const findEventBySlug = (events, slug) => {
  const key = String(slug || '').toLowerCase().match(/([0-9a-f]{8})$/)?.[1]
  return key ? events.find(e => e.id.startsWith(key)) : undefined
}
