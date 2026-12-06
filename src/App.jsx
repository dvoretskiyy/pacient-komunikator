import React, { useEffect } from 'react'
import { useApp } from './context/AppContext.jsx'
import PhoneFrame from './components/PhoneFrame.jsx'

import HomeScreen from './screens/patient/HomeScreen.jsx'
import BodyScreen from './screens/patient/BodyScreen.jsx'
import PainTypeScreen from './screens/patient/PainTypeScreen.jsx'
import PainIntensityScreen from './screens/patient/PainIntensityScreen.jsx'
import PainSummaryScreen from './screens/patient/PainSummaryScreen.jsx'
import NeedsScreen from './screens/patient/NeedsScreen.jsx'
import NeedsSummaryScreen from './screens/patient/NeedsSummaryScreen.jsx'
import ConsentScreen from './screens/patient/ConsentScreen.jsx'
import SentScreen from './screens/patient/SentScreen.jsx'
import InboxScreen from './screens/staff/InboxScreen.jsx'
import AskQuestionScreen from './screens/staff/AskQuestionScreen.jsx'
import HelpOverlay from './screens/overlays/HelpOverlay.jsx'
import LanguageOverlay from './screens/overlays/LanguageOverlay.jsx'

import './App.css'

const SCREENS = {
  home: HomeScreen,
  body: BodyScreen,
  painType: PainTypeScreen,
  painIntensity: PainIntensityScreen,
  painSummary: PainSummaryScreen,
  needs: NeedsScreen,
  needsSummary: NeedsSummaryScreen,
  consent: ConsentScreen,
  sent: SentScreen,
  inbox: InboxScreen,
  ask: AskQuestionScreen,
}

export default function App() {
  const { t, lang, role, setRole, current, overlay } = useApp()

  useEffect(() => {
    document.documentElement.lang = lang === 'ua' ? 'uk' : lang
  }, [lang])

  const Current = SCREENS[current] ?? HomeScreen

  const overlayNode =
    overlay === 'help' ? <HelpOverlay /> : overlay === 'lang' ? <LanguageOverlay /> : null

  return (
    <div className="app">
      <div className="app__chrome">
        <div className="app__brand">Pacient komunikátor</div>
        <div className="role-switch" role="tablist" aria-label="Pohľad">
          <button
            role="tab"
            aria-selected={role === 'patient'}
            className={`role-switch__btn ${role === 'patient' ? 'is-active' : ''}`}
            onClick={() => setRole('patient')}
          >
            {t.role_patient}
          </button>
          <button
            role="tab"
            aria-selected={role === 'staff'}
            className={`role-switch__btn ${role === 'staff' ? 'is-active' : ''}`}
            onClick={() => setRole('staff')}
          >
            {t.role_staff}
          </button>
        </div>
      </div>

      <div className="app__stage">
        <PhoneFrame overlay={overlayNode}>
          <Current />
        </PhoneFrame>
      </div>
    </div>
  )
}
