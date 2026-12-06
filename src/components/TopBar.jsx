import React from 'react'
import Icon from './Icon.jsx'
import { useApp } from '../context/AppContext.jsx'
import { LANGUAGES } from '../i18n.js'
import './TopBar.css'

export default function TopBar({ title, showBack = false, showLang = true }) {
  const { t, lang, back, openOverlay } = useApp()
  const short = LANGUAGES.find((l) => l.code === lang)?.short ?? 'SK'

  return (
    <div className="topbar">
      <div className="topbar__left">
        {showBack && (
          <button className="topbar__back" onClick={back} aria-label={t.back}>
            <Icon name="back" size={22} />
            <span>{t.back}</span>
          </button>
        )}
      </div>
      {title && <h1 className="topbar__title">{title}</h1>}
      <div className="topbar__right">
        {showLang && (
          <button className="topbar__lang" onClick={() => openOverlay('lang')} aria-label={`${t.language_title}: ${short}`}>
            <Icon name="globe" size={18} />
            <span>{short}</span>
          </button>
        )}
      </div>
    </div>
  )
}
