import React from 'react'
import Icon from './Icon.jsx'
import './OptionRow.css'

export default function OptionRow({ icon, title, subtitle, selected = false, onClick }) {
  return (
    <button className={`option ${selected ? 'option--selected' : ''}`} aria-pressed={selected} onClick={onClick}>
      {icon && (
        <span className="option__icon">
          <Icon name={icon} size={28} />
        </span>
      )}
      <span className="option__text">
        <span className="option__title">{title}</span>
        {subtitle && <span className="option__subtitle">{subtitle}</span>}
      </span>
      <span className="option__check" aria-hidden="true">
        {selected && <Icon name="check" size={22} />}
      </span>
    </button>
  )
}
