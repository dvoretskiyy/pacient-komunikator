import React from 'react'
import './Screen.css'

export function Screen({ header, children, footer }) {
  return (
    <div className="screen">
      {header}
      <div className="screen__body">{children}</div>
      {footer && <div className="screen__footer">{footer}</div>}
    </div>
  )
}
