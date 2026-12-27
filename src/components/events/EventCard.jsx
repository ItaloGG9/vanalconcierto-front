import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, ArrowLeftRight, Users, Building2 } from 'lucide-react'
import { eventPath } from '../../utils/eventLink'
import './EventCard.css'

export default function EventCard({ event }) {
  const available = event.available_capacity  // ← CAMBIO: usar el campo calculado automáticamente
  const hasOffer = event.original_price && event.original_price > event.price
  const discount = hasOffer
    ? Math.round((1 - event.price / event.original_price) * 100)
    : null

  const isLow = available > 0 && available <= 5
  const isSoldOut = available <= 0

  // Link real a /evento/<slug>, para que Google encuentre cada evento desde la portada
  const Card = isSoldOut ? 'article' : Link
  const linkProps = isSoldOut ? {} : { to: eventPath(event), state: { fromHome: true }, preventScrollReset: true }

  return (
    <Card className={`ecard ${isSoldOut ? 'ecard--soldout' : ''}`} {...linkProps}>
      {/* Imagen */}
      <div className="ecard__img-wrap">
        {event.image_url
          ? <img src={event.image_url} alt={event.title} className="ecard__img" loading="lazy" />
          : <div className="ecard__img-placeholder">🎵</div>
        }

        {/* Badges */}
        <div className="ecard__badges">
          {hasOffer && !isSoldOut && (
            <span className="ecard__badge ecard__badge--offer">-{discount}%</span>
          )}
          {event.is_round_trip && (
            <span className="ecard__badge ecard__badge--trip">
              <ArrowLeftRight size={10} /> I/V
            </span>
          )}
          {isSoldOut && (
            <span className="ecard__badge ecard__badge--sold">Agotado</span>
          )}
          {isLow && !isSoldOut && (
            <span className="ecard__badge ecard__badge--low">¡Últimos!</span>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="ecard__body">
        <h3 className="ecard__title">{event.title}</h3>

        <div className="ecard__meta">
          <span className="ecard__meta-item">
            <Calendar size={13} />
            {format(new Date(event.event_date), "d MMM yyyy", { locale: es })}
          </span>
          {event.venue && (
            <span className="ecard__meta-item">
              <Building2 size={13} />
              {event.venue}
            </span>
          )}
          {event.pickup_info && (
            <span className="ecard__meta-item">
              <MapPin size={13} />
              {event.pickup_info.split('\n')[0].substring(0, 30)}...
            </span>
          )}
        </div>

        <div className="ecard__footer">
          <div className="ecard__price-wrap">
            {hasOffer && (
              <span className="ecard__price-original">
                ${Number(event.original_price).toLocaleString('es-CL')}
              </span>
            )}
            <span className="ecard__price">
              ${Number(event.price).toLocaleString('es-CL')}
              <span className="ecard__price-currency"> CLP</span>
            </span>
          </div>

          <div className="ecard__stock">
            <Users size={12} />
            {isSoldOut ? 'Sin cupos' : `${available} cupos`}
          </div>
        </div>

        <span className={`ecard__cta ${isSoldOut ? 'ecard__cta--disabled' : ''}`}>
          {isSoldOut ? 'Sin disponibilidad' : 'Ver y comprar →'}
        </span>
      </div>
    </Card>
  )
}