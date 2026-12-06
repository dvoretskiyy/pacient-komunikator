import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import Button from '../../components/Button.jsx'
import MessageItem from '../../components/MessageItem.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { describeMessage } from '../../messages.js'
import './InboxScreen.css'

export default function InboxScreen() {
  const { t, outbox, nav, question } = useApp()
  const messages = [...outbox].reverse()

  return (
    <Screen
      footer={<Button variant="primary" onClick={() => nav('ask')}>{t.staff_ask}</Button>}
    >
      <div className="inbox__head">
        <h1 className="inbox__title">{t.staff_inbox}</h1>
        <span className="inbox__badge">{messages.length} {t.staff_new}</span>
      </div>
      {question && (
        <p className="inbox__waiting" role="status">
          {t.staff_waiting}: <strong>{t.staff_q[question]}</strong>
        </p>
      )}
      <div className="inbox__list">
        {messages.map((m) => {
          const d = describeMessage(t, m)
          return <MessageItem key={m.id} {...d} time={m.time} urgent={m.urgent} />
        })}
      </div>
    </Screen>
  )
}
