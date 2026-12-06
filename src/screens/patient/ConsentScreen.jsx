import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import OptionRow from '../../components/OptionRow.jsx'
import { useApp } from '../../context/AppContext.jsx'
import './ConsentScreen.css'

const OPTIONS = ['yes', 'no', 'dunno', 'more_time']

export default function ConsentScreen() {
  const { t, draft, setDraft, nav, answer, question } = useApp()
  // Ak zdravotník položil otázku, zobrazí sa tá; inak predvolená otázka
  const questionText = question ? t.staff_q[question] : t.consent_q

  const choose = (key) => {
    setDraft({ consent: key })
    answer(key)
    nav('sent')
  }

  return (
    <Screen header={<TopBar title={t.consent_from} showBack />}>
      <p className="consent__question">{questionText}</p>
      {OPTIONS.map((key) => (
        <OptionRow
          key={key}
          title={t.consent[key]}
          selected={draft.consent === key}
          onClick={() => choose(key)}
        />
      ))}
    </Screen>
  )
}
