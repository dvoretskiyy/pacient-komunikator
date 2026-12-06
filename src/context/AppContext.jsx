import React, { createContext, useContext, useMemo, useReducer } from 'react'
import { strings } from '../i18n.js'

const AppContext = createContext(null)

const initialDraft = { kind: null, bodyPart: null, painType: null, intensity: null, need: null, consent: null }

const initialState = {
  lang: 'sk',
  role: 'patient',
  stack: ['home'],
  draft: { ...initialDraft },
  overlay: null,
  question: null, // otázka od zdravotníka, ktorá čaká na odpoveď pacienta
  outbox: [
    // Prednahraté správy pre demonštráciu pohľadu zdravotníka (simulované lokálne dáta)
    { id: 1, kind: 'pain', bodyPart: 'head', intensity: 'strong', time: '14:32', urgent: false },
    { id: 2, kind: 'help', time: '14:35', urgent: true },
    { id: 3, kind: 'need', need: 'drink', time: '14:41', urgent: false },
  ],
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_LANG':
      return { ...state, lang: action.lang, overlay: null }
    case 'SET_ROLE':
      return { ...state, role: action.role, stack: action.role === 'patient' ? ['home'] : ['inbox'], overlay: null }
    case 'NAV':
      return { ...state, stack: [...state.stack, action.screen] }
    case 'BACK':
      return { ...state, stack: state.stack.length > 1 ? state.stack.slice(0, -1) : state.stack }
    case 'RESET':
      return { ...state, stack: [state.role === 'patient' ? 'home' : 'inbox'], draft: { ...initialDraft }, overlay: null }
    case 'SET_DRAFT':
      return { ...state, draft: { ...state.draft, ...action.patch } }
    case 'OPEN_OVERLAY':
      return { ...state, overlay: action.overlay }
    case 'CLOSE_OVERLAY':
      return { ...state, overlay: null }
    case 'ASK':
      return { ...state, question: action.question }
    case 'ANSWER': {
      const msg = { id: Date.now(), time: nowTime(), kind: 'consent', consent: action.answer, question: state.question, urgent: false }
      return { ...state, question: null, outbox: [...state.outbox, msg] }
    }
    case 'SEND': {
      const msg = { id: Date.now(), time: nowTime(), ...action.message }
      return { ...state, outbox: [...state.outbox, msg] }
    }
    default:
      return state
  }
}

function nowTime() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const api = useMemo(() => {
    const t = strings[state.lang]
    return {
      ...state,
      t,
      current: state.stack[state.stack.length - 1],
      setLang: (lang) => dispatch({ type: 'SET_LANG', lang }),
      setRole: (role) => dispatch({ type: 'SET_ROLE', role }),
      nav: (screen) => dispatch({ type: 'NAV', screen }),
      back: () => dispatch({ type: 'BACK' }),
      reset: () => dispatch({ type: 'RESET' }),
      setDraft: (patch) => dispatch({ type: 'SET_DRAFT', patch }),
      openOverlay: (overlay) => dispatch({ type: 'OPEN_OVERLAY', overlay }),
      closeOverlay: () => dispatch({ type: 'CLOSE_OVERLAY' }),
      send: (message) => dispatch({ type: 'SEND', message }),
      ask: (question) => dispatch({ type: 'ASK', question }),
      answer: (answer) => dispatch({ type: 'ANSWER', answer }),
    }
  }, [state])

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
