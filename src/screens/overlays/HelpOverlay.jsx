import React from 'react'
import Overlay from '../../components/Overlay.jsx'
import Button from '../../components/Button.jsx'
import Icon from '../../components/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'
import './HelpOverlay.css'

export default function HelpOverlay() {
  const { t, closeOverlay } = useApp()
  return (
    <Overlay onClose={closeOverlay} labelledBy="help-title">
      <div className="help-overlay">
        <span className="help-overlay__badge">
          <Icon name="bell" size={40} />
        </span>
        <h2 id="help-title" className="help-overlay__title">{t.help_title}</h2>
        <p className="help-overlay__sub">{t.help_sub}</p>
        <Button variant="primary" onClick={closeOverlay}>{t.ok}</Button>
      </div>
    </Overlay>
  )
}
