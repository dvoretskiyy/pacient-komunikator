import React from 'react'
import Overlay from '../../components/Overlay.jsx'
import Icon from '../../components/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { LANGUAGES } from '../../i18n.js'
import './LanguageOverlay.css'

export default function LanguageOverlay() {
  const { t, lang, setLang, closeOverlay } = useApp()
  return (
    <Overlay title={t.language_title} onClose={closeOverlay} labelledBy="lang-title">
      <div className="lang-list" role="radiogroup" aria-labelledby="lang-title">
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            className={`lang-item ${lang === l.code ? 'lang-item--selected' : ''}`}
            role="radio"
            aria-checked={lang === l.code}
            onClick={() => setLang(l.code)}
          >
            <span>{l.label} ({l.short})</span>
            {lang === l.code && <Icon name="check" size={22} />}
          </button>
        ))}
      </div>
    </Overlay>
  )
}
