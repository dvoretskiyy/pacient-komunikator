import React from 'react'
import Icon from './Icon.jsx'
import './Tile.css'

export default function Tile({ icon, title, subtitle, highlight = false, onClick }) {
  return (
    <button className={`tile ${highlight ? 'tile--highlight' : ''}`} onClick={onClick}>
      <span className="tile__icon">
        <Icon name={icon} size={40} />
      </span>
      <span className="tile__text">
        <span className="tile__title">{title}</span>
        {subtitle && <span className="tile__subtitle">{subtitle}</span>}
      </span>
    </button>
  )
}
