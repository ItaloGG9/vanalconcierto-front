import { useState, useEffect } from 'react'
import { useInView } from 'react-intersection-observer'
import { useLocation, useMatch, useNavigate } from 'react-router-dom'
import { getEvents } from '../services/api'
import { findEventBySlug } from '../utils/eventLink'
import Hero from '../components/layout/Hero'
import EventCard from '../components/events/EventCard'
import EventPanel from '../components/events/EventPanel'
import SocialSection from '../components/sections/SocialSection'
import FaqPreview from '../components/sections/FaqPreview'
import toast from 'react-hot-toast'
import './Home.css'
import { GENRES } from '../utils/genres'

function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const steps = [
    { icon: '🎫', num: '01', title: 'Elige tu concierto', desc: 'Explora los eventos disponibles y elige el que más te guste.' },
    { icon: '💳', num: '02', title: 'Reserva tu cupo', desc: 'Paga con tarjeta de débito o crédito a través de Mercado Pago, o por transferencia bancaria.' },
    { icon: '📲', num: '03', title: 'Recibe tu ticket QR', desc: 'Te llega por email un ticket personalizado con QR.' },
    { icon: '🚐', num: '04', title: '¡Sube a la van!', desc: 'El chofer escanea tu QR y partes al concierto sin complicaciones.' },
  ]
  return (
    <section className="how" id="como-funciona" ref={ref}>
      <div className="container">
        <div className={`how__header ${inView ? 'how__header--visible' : ''}`}>
          <span className="tag" style={{background:'rgba(245,197,24,0.1)', color:'var(--accent)', border:'1px solid rgba(245,197,24,0.2)'}}>
            Proceso simple
          </span>
          <h2 className="how__title">¿Cómo funciona?</h2>
        </div>
        <div className="how__steps">
          {steps.map((s, i) => (
            <div key={i} className={`how__step ${inView ? 'how__step--visible' : ''}`} style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="how__step-num">{s.num}</div>
              <div className="how__step-icon">{s.icon}</div>
              <h3 className="how__step-title">{s.title}</h3>
              <p className="how__step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact" id="contacto">
      <div className="container">
        <div className="contact__inner">
          <div className="contact__text">
            <h2 className="contact__title">¿Tienes preguntas?</h2>
            <p>Escríbenos y te respondemos a la brevedad.</p>
          </div>
          <div className="contact__links">
            <a href="https://wa.me/56954084889" target="_blank" rel="noreferrer" className="contact__btn contact__btn--wa">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Filtros del inicio: Todos primero y Otro al final
const GENRE_FILTERS = [
  { id: 'all', label: '🎵 Todos' },
  ...GENRES.filter(g => g.id !== 'otro'),
  ...GENRES.filter(g => g.id === 'otro'),
]

const EVENTS_PER_PAGE = 12

export default function Home() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [activeGenre, setActiveGenre] = useState('all')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const { ref: eventsRef, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const loadEvents = () => {
    setLoading(true)
    setFailed(false)
    getEvents()
      .then(res => setEvents(res.data))
      .catch(() => { setFailed(true); toast.error('No se pudieron cargar los eventos') })
      .finally(() => setLoading(false))
  }
  useEffect(loadEvents, [])

  // El evento abierto lo define la dirección: /evento/<slug>
  const navigate = useNavigate()
  const location = useLocation()
  const slug = useMatch('/evento/:slug')?.params.slug
  const selected = slug ? findEventBySlug(events, slug) : undefined
  const eventNotFound = !!slug && !loading && !failed && !selected

  const closeEvent = () => (location.state?.fromHome ? navigate(-1) : navigate('/', { replace: true }))

  useEffect(() => {
    if (!selected) return
    const previous = document.title
    document.title = `Van a ${selected.title}${selected.venue ? ` en ${selected.venue}` : ''} | VanAlConcierto`
    return () => { document.title = previous.includes(selected.title) ? 'VanAlConcierto - Transporte a conciertos' : previous }
  }, [selected])

  useEffect(() => {
    if (eventNotFound) document.getElementById('eventos')?.scrollIntoView()
  }, [eventNotFound])

  // Viene de otra página pidiendo una sección (menú): se espera a los eventos para no quedar corridos
  const scrollTo = location.state?.scrollTo
  useEffect(() => {
    if (scrollTo && !loading) document.getElementById(scrollTo)?.scrollIntoView()
  }, [scrollTo, loading])

  useEffect(() => { setPage(1) }, [activeGenre, search])

  const filteredEvents = events
    .filter(e => activeGenre === 'all' || e.genre === activeGenre)
    .filter(e => !search || `${e.title} ${e.venue || ''}`.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(a.event_date) - new Date(b.event_date))

  const totalPages = Math.ceil(filteredEvents.length / EVENTS_PER_PAGE)
  const pageEvents = filteredEvents.slice((page - 1) * EVENTS_PER_PAGE, page * EVENTS_PER_PAGE)

  const scrollToEvents = () => {
    document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main>
      <Hero />

      <section className="events-section" id="eventos" ref={eventsRef}>
        <div className="container">
          <div className={`events-section__header ${inView ? 'events-section__header--visible' : ''}`}>
            <span className="tag" style={{background:'rgba(245,197,24,0.1)', color:'var(--accent)', border:'1px solid rgba(245,197,24,0.2)'}}>
              Próximos viajes
            </span>
            <h2 className="events-section__title">Eventos disponibles</h2>
            <p className="events-section__sub">Ida y vuelta, solo ida o solo regreso. Precio por persona.</p>
          </div>

          {eventNotFound && (
            <div className="events-notice" role="status">
              Ese evento ya no está disponible. Mira los próximos viajes 👇
            </div>
          )}

          <div className="events-search">
            <span className="events-search__icon">🔍</span>
            <input
              type="text"
              className="events-search__input"
              placeholder="Buscar evento..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="events-search__clear" onClick={() => setSearch('')}>✕</button>
            )}
          </div>

          <div className="events-genres">
            {GENRE_FILTERS.map(g => (
              <button
                key={g.id}
                className={`events-genre-btn ${activeGenre === g.id ? 'events-genre-btn--active' : ''}`}
                onClick={() => setActiveGenre(g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>

          {!loading && filteredEvents.length > 0 && (
            <div className="events-count">
              Mostrando {(page - 1) * EVENTS_PER_PAGE + 1}–{Math.min(page * EVENTS_PER_PAGE, filteredEvents.length)} de {filteredEvents.length} eventos
            </div>
          )}

          {loading ? (
            <div className="events-scroll-container">
              {[1,2,3,4,5,6,7,8].map(i => (
                <div key={i} className="ecard-skeleton">
                  <div className="skeleton" style={{aspectRatio:'16/9'}} />
                  <div style={{padding:'14px', display:'flex', flexDirection:'column', gap:'8px'}}>
                    <div className="skeleton" style={{height:'20px', width:'70%'}} />
                    <div className="skeleton" style={{height:'12px', width:'50%'}} />
                    <div className="skeleton" style={{height:'36px', marginTop:'8px'}} />
                  </div>
                </div>
              ))}
            </div>
          ) : failed ? (
            <div className="events-empty">
              <span>📡</span>
              <p>No pudimos cargar los eventos.<br />Revisa tu conexión e intenta de nuevo.</p>
              <button className="events-retry" onClick={loadEvents}>Reintentar</button>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="events-empty">
              <span>🎵</span>
              <p>
                {search ? `No se encontraron eventos para "${search}"`
                  : activeGenre !== 'all' ? 'No hay eventos para este género'
                  : 'No hay eventos disponibles por ahora.'}
                <br />¡Vuelve pronto!
              </p>
            </div>
          ) : (
            <>
              <div className="events-scroll-container">
                {pageEvents.map((event, i) => (
                  <div
                    key={event.id}
                    className={`events-grid__item ${inView ? 'events-grid__item--visible' : ''}`}
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <EventCard event={event} />
                  </div>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="events-pagination">
                  <button
                    className="events-page-btn"
                    onClick={() => { setPage(p => p - 1); scrollToEvents() }}
                    disabled={page === 1}
                  >
                    ← Anterior
                  </button>
                  <div className="events-page-numbers">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                      <button
                        key={n}
                        className={`events-page-num ${page === n ? 'events-page-num--active' : ''}`}
                        onClick={() => { setPage(n); scrollToEvents() }}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <button
                    className="events-page-btn"
                    onClick={() => { setPage(p => p + 1); scrollToEvents() }}
                    disabled={page === totalPages}
                  >
                    Siguiente →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <HowItWorks />

      {/* ← NUEVA SECCIÓN: Reseñas + Instagram */}
      <SocialSection />

      <FaqPreview />

      <ContactSection />

      {selected && (
        <EventPanel key={selected.id} event={selected} onClose={closeEvent} />
      )}
    </main>
  )
}