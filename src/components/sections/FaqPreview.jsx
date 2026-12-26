import { Link } from 'react-router-dom'
import { FAQ_GROUPS, FAQ_PATH } from '../../utils/faq'
import FaqList from './FaqList'

const TOP = FAQ_GROUPS.flatMap(g => g.items).filter(i => i.top)

// Resumen en la portada: las preguntas más importantes y el link a todas
export default function FaqPreview() {
  return (
    <section className="faq-preview" id="preguntas">
      <div className="faq-container">
        <div className="faq-header">
          <span className="tag faq-tag">Resuelve tus dudas</span>
          <h2 className="faq-title">Preguntas frecuentes</h2>
        </div>
        <FaqList items={TOP} />
        <Link to={FAQ_PATH} className="faq-more">Ver todas las preguntas →</Link>
      </div>
    </section>
  )
}
