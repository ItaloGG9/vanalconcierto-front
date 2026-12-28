// Recintos agrupados por categoría.
// early: true = la van sale 1 hora antes (distancia, público, congestión, accesos).
export const VENUE_GROUPS = [
  {
    label: 'Estadios y recintos deportivos',
    venues: [
      { name: 'Estadio Nacional', early: true },
      { name: 'Estadio Monumental David Arellano', early: true },
      { name: 'Estadio Santa Laura', early: true },
      { name: 'Estadio Bicentenario Municipal de La Florida', early: true },
      { name: 'Claro Arena', early: true },
      { name: 'Club Hípico de Santiago', early: true },
      { name: 'Hipódromo Chile', early: true },
    ],
  },
  {
    label: 'Arenas y recintos de mayor convocatoria',
    venues: [
      { name: 'Santander Arena (ex Movistar Arena)' },
      { name: 'Espacio Riesco' },
      { name: 'Parque Estadio Nacional', early: true },
      { name: 'Parque Bicentenario de Cerrillos', early: true },
      { name: 'Parque La Araucana', early: true },
      { name: 'Cúpula' },
      { name: 'RBX' },
      { name: 'Parque Ciudad Empresarial' },
    ],
  },
  {
    label: 'Teatros y salas de espectáculos',
    venues: [
      { name: 'Teatro Caupolicán' },
      { name: 'Teatro Coliseo' },
      { name: 'Teatro Cariola' },
      { name: 'Teatro Teletón' },
      { name: 'Teatro Nescafé de las Artes' },
      { name: 'Teatro Oriente' },
      { name: 'Teatro CA660' },
      { name: 'Teatro Municipal de Santiago' },
      { name: 'Matucana 100' },
      { name: 'Sala Metrónomo' },
    ],
  },
  {
    label: 'Clubes y otros recintos',
    venues: [
      { name: 'Club Chocolate' },
      { name: 'Blondie' },
      { name: 'Club Subterráneo' },
      { name: 'Club Amanda' },
    ],
  },
]

const ALL_VENUES = VENUE_GROUPS.flatMap(g => g.venues)

export const isKnownVenue = (name) => ALL_VENUES.some(v => v.name === name)

// Horas de anticipación con que sale la van desde Peñablanca
export const departureHours = (venue) => (ALL_VENUES.find(v => v.name === venue)?.early ? 6 : 5)

// "21:00" + recinto → "16:00" (o "15:00" en recintos con anticipación extra)
export const departureTime = (eventTime, venue) => {
  if (!/^\d{2}:\d{2}$/.test(eventTime || '')) return ''
  const [h, m] = eventTime.split(':').map(Number)
  const hour = (h - departureHours(venue) + 24) % 24
  return `${String(hour).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}
