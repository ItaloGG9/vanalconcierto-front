import { useState } from 'react'
import { createPortal } from 'react-dom'
import './useCloseGuard.css'

// Evita perder lo escrito en una ventana: si hay cambios, pregunta antes de cerrarla.
// hasChanges: función que devuelve true si el usuario ya escribió algo.
export function useCloseGuard(hasChanges, onClose) {
  const [asking, setAsking] = useState(false)

  const requestClose = () => (hasChanges() ? setAsking(true) : onClose())

  const closeDialog = asking && createPortal(
    <div className="close-guard" role="alertdialog" aria-modal="true" aria-labelledby="close-guard-title">
      <div className="close-guard__card">
        <h3 id="close-guard-title">¿Seguro que quieres cerrar?</h3>
        <p>Se perderá todo lo que escribiste en esta ventana.</p>
        <div className="close-guard__actions">
          <button type="button" className="close-guard__btn close-guard__btn--keep" autoFocus onClick={() => setAsking(false)}>Seguir editando</button>
          <button type="button" className="close-guard__btn close-guard__btn--discard" onClick={() => { setAsking(false); onClose() }}>Sí, cerrar</button>
        </div>
      </div>
    </div>,
    document.body
  )

  return { requestClose, closeDialog }
}
