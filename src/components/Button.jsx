import React from 'react'
import Icon from './Icon.jsx'
import './Button.css'

export default function Button({ variant = 'primary', icon, children, className = '', ...props }) {
  return (
    <button className={`btn btn--${variant} ${className}`} {...props}>
      {icon && <Icon name={icon} size={20} />}
      <span>{children}</span>
    </button>
  )
}
