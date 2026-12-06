import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import Button from '../../components/Button.jsx'
import SummaryCard from '../../components/SummaryCard.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function PainSummaryScreen() {
  const { t, draft, nav, back, reset, send } = useApp()

  const detail = [
    draft.bodyPart && t.body[draft.bodyPart],
    draft.intensity && t.intensity[draft.intensity],
    draft.painType && t.paintype[draft.painType],
  ]
    .filter(Boolean)
    .join(' · ')

  const onSend = () => {
    send({
      kind: 'pain',
      bodyPart: draft.bodyPart,
      intensity: draft.intensity,
      painType: draft.painType,
      urgent: draft.intensity === 'severe',
    })
    nav('sent')
  }

  return (
    <Screen
      header={<TopBar title={t.summary_title} showBack />}
      footer={
        <>
          <Button variant="primary" icon="send" onClick={onSend}>{t.send}</Button>
          <Button variant="secondary" onClick={back}>{t.edit}</Button>
          <Button variant="danger" onClick={reset}>{t.cancel}</Button>
        </>
      }
    >
      <SummaryCard icon="pain" category={t.summary_pain} detail={detail} />
    </Screen>
  )
}
