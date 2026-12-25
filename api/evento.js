import { SITE_URL, findEventBySlug } from '../src/utils/eventLink.js'
import { fetchEvents } from './_events.js'
import { eventHtml } from './_eventHtml.js'

// /evento/<slug>: la misma web, pero con los datos del evento en el HTML
export default async function handler(req, res) {
  const origin = process.env.VERCEL_ENV === 'production' ? SITE_URL : `https://${process.env.VERCEL_URL}`

  let html
  try {
    const page = await fetch(`${origin}/index.html`, { signal: AbortSignal.timeout(5000) })
    if (!page.ok) throw new Error(`index.html respondió ${page.status}`)
    html = await page.text()
    if (!html.includes('id="root"')) throw new Error('index.html no es la web')
  } catch (e) {
    console.error('evento: no se pudo leer index.html', e)
    res.setHeader('Cache-Control', 'no-store')
    return res.redirect(302, '/')
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  try {
    const event = findEventBySlug(await fetchEvents(), req.query.slug)
    if (event) {
      res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=120')
      return res.status(200).send(eventHtml(html, event))
    }
    // Evento pasado o que no existe: la web avisa y muestra los próximos; Google lo saca del índice
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60')
    return res.status(404).send(html)
  } catch (e) {
    // Si el backend no responde, la web se abre igual con los datos generales
    console.error('evento: no se pudieron leer los eventos', e)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).send(html)
  }
}
