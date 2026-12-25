import { SITE_URL, eventUrl } from '../src/utils/eventLink.js'
import { escapeHtml } from './_events.js'

const formatDate = (iso) => new Intl.DateTimeFormat('es-CL', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Santiago',
}).format(new Date(iso))

// Pone el título, la descripción y la imagen del evento en el HTML de la web:
// es lo que leen Google y las vistas previas de WhatsApp, Facebook o Instagram.
export function eventHtml(html, event) {
  const url = eventUrl(event)
  const place = event.venue ? ` en ${event.venue}` : ''
  const price = Math.round(Number(event.price))
  const title = `Van a ${event.title}${place} | VanAlConcierto`
  const description = `Transporte ida y vuelta desde la V Región a ${event.title}${place}, ${formatDate(event.event_date)}`
    + `${event.event_time ? ` a las ${event.event_time} hrs` : ''}. Reserva tu cupo desde $${price.toLocaleString('es-CL')}.`
  const image = event.image_url || `${SITE_URL}/van-al-concierto_logo-completo_500x500.png`

  const jsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Transporte a ${event.title}${place}`,
    description,
    image,
    brand: { '@type': 'Brand', name: 'VanAlConcierto' },
    offers: {
      '@type': 'Offer',
      url,
      price,
      priceCurrency: 'CLP',
      availability: `https://schema.org/${event.available_capacity > 0 ? 'InStock' : 'SoldOut'}`,
    },
  }).replace(/</g, '\\u003c')

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="VanAlConcierto" />',
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n    ')

  return html
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<link rel="canonical"[^>]*>/, '')
    .replace(/<meta property="og:[^>]*>/g, '')
    .replace('</head>', () => `  ${tags}\n  </head>`)
}
