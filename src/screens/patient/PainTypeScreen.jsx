import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import Button from '../../components/Button.jsx'
import OptionRow from '../../components/OptionRow.jsx'
import { useApp } from '../../context/AppContext.jsx'

const TYPES = ['sharp', 'dull', 'throb']

export default function PainTypeScreen() {
  const { t, draft, setDraft, nav } = useApp()
  return (
    <Screen
      header={<TopBar title={t.paintype_title} showBack />}
      footer={
        <Button variant="primary" disabled={!draft.painType} aria-disabled={!draft.painType} onClick={() => nav('painIntensity')}>
          {t.cont}
        </Button>
      }
    >
      {TYPES.map((key) => (
        <OptionRow
          key={key}
          title={t.paintype[key]}
          selected={draft.painType === key}
          onClick={() => setDraft({ painType: key })}
        />
      ))}
    </Screen>
  )
}
