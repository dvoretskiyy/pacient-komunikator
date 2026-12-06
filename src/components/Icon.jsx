import React from 'react'

const paths = {
  pain: (
    <>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </>
  ),
  need: (
    <>
      <path d="M6 3h12l-1 9a5 5 0 0 1-10 0L6 3Z" />
      <path d="M9 21h6" />
    </>
  ),
  consent: (
    <>
      <path d="M21 11.5a8.5 8.5 0 0 1-12.2 7.7L3 21l1.8-5.8A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 12.5 11 15l4.5-5" />
    </>
  ),
  help: (
    <>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9Z" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </>
  ),
  check: (
    <>
      <path d="M20 6 9 17l-5-5" />
    </>
  ),
  drink: (
    <>
      <path d="M6 3h12l-1.2 16.1a2 2 0 0 1-2 1.9H9.2a2 2 0 0 1-2-1.9L6 3Z" />
      <path d="M6.6 9h10.8" />
    </>
  ),
  eat: (
    <>
      <path d="M5 3v8a2 2 0 0 0 4 0V3M7 3v18" />
      <path d="M16 3c-1.5 0-3 1.5-3 5s1.5 4 3 4v6" />
    </>
  ),
  toilet: (
    <>
      <path d="M6 3v6a4 4 0 0 0 8 0V3" />
      <path d="M8 13l-1 8M12 13l1 8" />
      <path d="M4 3h12" />
    </>
  ),
  back: (
    <>
      <path d="M15 18 9 12l6-6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
    </>
  ),
  send: (
    <>
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9Z" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
}

export default function Icon({ name, size = 24, className }) {
  const content = paths[name]
  if (!content) return null
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  )
}
