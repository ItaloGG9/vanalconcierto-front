import { ChevronDown } from 'lucide-react'
import './Faq.css'

// Convierte **negrita** y [texto](link) en elementos
function rich(text) {
  return text.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/g).map((part, i) => {
    const link = part.match(/^\[(.+?)\]\((.+?)\)$/)
    if (link) return <a key={i} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a>
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    return part
  })
}

function Block({ block }) {
  if (typeof block === 'string') return <p>{rich(block)}</p>
  const Tag = block.steps ? 'ol' : 'ul'
  return <Tag>{(block.steps || block.list).map((t, i) => <li key={i}>{rich(t)}</li>)}</Tag>
}

export default function FaqList({ items }) {
  return (
    <div className="faq-list">
      {items.map(item => (
        <details key={item.q} className="faq-item">
          <summary>
            <span>{item.q}</span>
            <ChevronDown size={20} aria-hidden="true" />
          </summary>
          <div className="faq-item__answer">
            {item.a.map((block, i) => <Block key={i} block={block} />)}
          </div>
        </details>
      ))}
    </div>
  )
}
