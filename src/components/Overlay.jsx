import React, { useEffect, useRef } from 'react'
import './Overlay.css'

export default function Overlay({ title, onClose, children, labelledBy }) {
  const panelRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  // Pri otvorení presunie fokus do dialógu, po zatvorení ho vráti na prvok, ktorý dialóg otvoril
  useEffect(() => {
    const opener = document.activeElement
    panelRef.current?.focus()
    return () => {
      if (opener && document.contains(opener)) opener.focus()
    }
  }, [])

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="overlay__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
      >
        {title && <h2 id={labelledBy} className="overlay__title">{title}</h2>}
        {children}
      </div>
    </div>
  )
}
