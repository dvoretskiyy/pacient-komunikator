import React from 'react'
import StatusBar from './StatusBar.jsx'
import './PhoneFrame.css'

export default function PhoneFrame({ children, overlay }) {
  return (
    <div className="phone">
      <div className="phone__screen">
        <StatusBar />
        <div className="phone__content">{children}</div>
        <div className="phone__home" aria-hidden="true">
          <span className="phone__home-bar" />
        </div>
        {overlay}
      </div>
    </div>
  )
}
