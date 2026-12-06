import React from 'react'
import Icon from './Icon.jsx'
import './MessageItem.css'

export default function MessageItem({ icon, title, detail, time, urgent }) {
  return (
    <div className={`message ${urgent ? 'message--urgent' : ''}`}>
      <span className="message__icon">
        <Icon name={icon} size={24} />
      </span>
      <span className="message__body">
        <span className="message__head">
          <span className="message__title">{title}</span>
          <span className="message__time">{time}</span>
        </span>
        {detail && <span className="message__detail">{detail}</span>}
      </span>
    </div>
  )
}
