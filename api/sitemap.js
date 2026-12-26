import { SITE_URL, eventUrl } from '../src/utils/eventLink.js'
import { FAQ_PATH } from '../src/utils/faq.js'
import { fetchEvents, escapeHtml } from './_events.js'

// /sitemap.xml: portada, preguntas frecuentes y un link por cada evento publicado
export default async function handler(req, res) {
  let events = []
  let cache = 'public, max-age=0, s-maxage=600'
  try {
    events = await fetchEvents()
  } catch (e) {
    console.error('sitemap: no se pudieron leer los eventos', e)
    cache = 'no-store'
  }
  const urls = [`${SITE_URL}/`, SITE_URL + FAQ_PATH, ...events.map(eventUrl)]
  res.setHeader('Content-Type', 'application/xml; charset=utf-8')
  res.setHeader('Cache-Control', cache)
  res.status(200).send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${escapeHtml(u)}</loc><changefreq>daily</changefreq></url>`).join('\n')}
</urlset>
`)
}
