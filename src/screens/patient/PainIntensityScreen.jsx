import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import Button from '../../components/Button.jsx'
import OptionRow from '../../components/OptionRow.jsx'
import { useApp } from '../../context/AppContext.jsx'
import './PainIntensityScreen.css'

const LEVELS = ['none', 'mild', 'medium', 'strong', 'severe']

export default function PainIntensityScreen() {
  const { t, draft, setDraft, nav } = useApp()
  return (
    <Screen
      header={<TopBar title={t.intensity_title} showBack />}
      footer={
        <Button variant="primary" disabled={!draft.intensity} aria-disabled={!draft.intensity} onClick={() => nav('painSummary')}>
          {t.cont}
        </Button>
      }
    >
      {LEVELS.map((key, i) => (
        <div key={key} className="intensity-row">
          <span className={`intensity-dot intensity-dot--${i}`} aria-hidden="true" />
          <OptionRow
            title={t.intensity[key]}
            selected={draft.intensity === key}
            onClick={() => setDraft({ intensity: key })}
          />
        </div>
      ))}
    </Screen>
  )
}
