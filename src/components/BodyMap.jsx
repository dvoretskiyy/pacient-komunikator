import React from 'react'
import './BodyMap.css'

const REGIONS = ['head', 'chest', 'belly', 'arm', 'leg', 'back']

export default function BodyMap({ labels, selected, onSelect }) {
  const isSel = (r) => selected === r
  const fill = (r) => (isSel(r) ? 'var(--color-selected)' : 'var(--color-border)')

  return (
    <div className="bodymap">
      <div className="bodymap__figure">
        {/* Silueta je doplnok pre myš/dotyk; pre klávesnicu a čítačky obrazovky slúži mriežka tlačidiel nižšie */}
        <svg viewBox="0 0 130 278" width="130" height="278" aria-hidden="true">
          {/* hlava */}
          <circle cx="65" cy="31" r="24" fill={fill('head')} className="bodymap__zone"
            onClick={() => onSelect('head')} />
          {/* krk + hrudník */}
          <rect x="48" y="58" width="34" height="14" rx="5" fill="var(--color-border)" />
          <path d="M38 70 h54 a8 8 0 0 1 8 8 v34 a8 8 0 0 1 -8 8 h-54 a8 8 0 0 1 -8 -8 v-34 a8 8 0 0 1 8 -8 Z"
            fill={fill('chest')} className="bodymap__zone"
            onClick={() => onSelect('chest')} />
          {/* brucho */}
          <path d="M38 122 h54 v30 a8 8 0 0 1 -8 8 h-38 a8 8 0 0 1 -8 -8 Z"
            fill={fill('belly')} className="bodymap__zone"
            onClick={() => onSelect('belly')} />
          {/* ruky */}
          <rect x="17" y="74" width="16" height="80" rx="8" fill={fill('arm')} className="bodymap__zone"
            onClick={() => onSelect('arm')} />
          <rect x="97" y="74" width="16" height="80" rx="8" fill={fill('arm')} className="bodymap__zone"
            onClick={() => onSelect('arm')} />
          {/* nohy */}
          <rect x="41" y="162" width="20" height="104" rx="9" fill={fill('leg')} className="bodymap__zone"
            onClick={() => onSelect('leg')} />
          <rect x="68" y="162" width="20" height="104" rx="9" fill={fill('leg')} className="bodymap__zone"
            onClick={() => onSelect('leg')} />
        </svg>
        <div className="bodymap__selected">
          {labels.body_selected}: <strong>{selected ? labels.body[selected] : '—'}</strong>
        </div>
      </div>

      <div className="bodymap__grid" role="group" aria-label={labels.title}>
        {REGIONS.map((r) => (
          <button
            key={r}
            className={`bodymap__btn ${isSel(r) ? 'bodymap__btn--selected' : ''}`}
            aria-pressed={isSel(r)}
            onClick={() => onSelect(r)}
          >
            {labels.body[r]}
          </button>
        ))}
      </div>
    </div>
  )
}
