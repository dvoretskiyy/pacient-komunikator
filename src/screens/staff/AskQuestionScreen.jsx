import React, { useState } from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import Button from '../../components/Button.jsx'
import OptionRow from '../../components/OptionRow.jsx'
import { useApp } from '../../context/AppContext.jsx'

const QUESTIONS = ['consent', 'pain', 'drink']

export default function AskQuestionScreen() {
  const { t, back, ask } = useApp()
  const [selected, setSelected] = useState(null)

  return (
    <Screen
      header={<TopBar title={t.staff_ask_title} showBack showLang={false} />}
      footer={
        <Button variant="primary" icon="send" disabled={!selected} aria-disabled={!selected} onClick={() => { ask(selected); back() }}>
          {t.staff_send_patient}
        </Button>
      }
    >
      {QUESTIONS.map((key) => (
        <OptionRow
          key={key}
          title={t.staff_q[key]}
          selected={selected === key}
          onClick={() => setSelected(key)}
        />
      ))}
    </Screen>
  )
}
