import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import Button from '../../components/Button.jsx'
import Icon from '../../components/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'
import './SentScreen.css'

export default function SentScreen() {
  const { t, reset } = useApp()
  return (
    <Screen
      footer={<Button variant="primary" onClick={reset}>{t.done}</Button>}
    >
      <div className="sent" role="status" aria-live="polite">
        <span className="sent__badge">
          <Icon name="check" size={44} />
        </span>
        <h1 className="sent__title">{t.sent_title}</h1>
        <p className="sent__sub">{t.sent_sub}</p>
      </div>
    </Screen>
  )
}
