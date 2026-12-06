import React from 'react'
import Icon from './Icon.jsx'
import './SummaryCard.css'

export default function SummaryCard({ icon, category, detail }) {
  return (
    <div className="summary-card">
      <span className="summary-card__icon">
        <Icon name={icon} size={36} />
      </span>
      <span className="summary-card__category">{category}</span>
      {detail && <span className="summary-card__detail">{detail}</span>}
    </div>
  )
}
