import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FAQ_TITLE, searchFaq, FAQ_GROUPS } from '../utils/faq'
import FaqList from '../components/sections/FaqList'

export default function Faq() {
  const [query, setQuery] = useState('')
  const { hash, key } = useLocation()
  const groups = searchFaq(query)

  useEffect(() => {
    const previous = document.title
    document.title = FAQ_TITLE
    return () => { document.title = previous === FAQ_TITLE ? 'VanAlConcierto - Transporte a conciertos' : previous }
  }, [])

  // Al entrar parte arriba, o en la categoría del link (/preguntas-frecuentes#devoluciones)
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash, key])

  const goTo = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    window.history.replaceState(window.history.state, '', `#${id}`)
  }

  return (
    <main className="faq-page">
      <div className="faq-container">
        <div className="faq-header">
          <span className="tag faq-tag">Resuelve tus dudas</span>
          <h1 className="faq-title">Preguntas frecuentes</h1>
          <p className="faq-sub">Todo lo que necesitas saber antes de subir a la van 🚐🎶</p>
        </div>

        <div className="faq-search">
          <span aria-hidden="true">🔍</span>
          <input
            type="text"
            aria-label="Buscar en las preguntas frecuentes"
            placeholder="Busca tu duda: devolución, asiento, horario..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && <button type="button" aria-label="Borrar búsqueda" onClick={() => setQuery('')}>✕</button>}
        </div>

        {!query.trim() && (
          <nav className="faq-chips" aria-label="Categorías">
            {FAQ_GROUPS.map(g => (
              <a key={g.id} href={`#${g.id}`} onClick={e => goTo(e, g.id)}>{g.icon} {g.title}</a>
            ))}
          </nav>
        )}

        {groups.map(g => (
          <section key={g.id} id={g.id} className="faq-group">
            <h2 className="faq-group__title"><span aria-hidden="true">{g.icon}</span> {g.title}</h2>
            <FaqList items={g.items} />
          </section>
        ))}

        {groups.length === 0 && (
          <p className="faq-empty" role="status">No encontramos respuestas para "{query}". Escríbenos por WhatsApp y te ayudamos.</p>
        )}

        <div className="faq-cta">
          <h2>¿No encontraste tu respuesta?</h2>
          <p>Escríbenos y te respondemos a la brevedad.</p>
          <div className="faq-cta__links">
            <a href="https://wa.me/56954084889" target="_blank" rel="noreferrer" className="faq-cta__wa">💬 WhatsApp</a>
            <Link to="/" state={{ scrollTo: 'eventos' }} className="faq-cta__events">Ver próximos eventos</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
