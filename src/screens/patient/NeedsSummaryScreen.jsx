import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import Button from '../../components/Button.jsx'
import SummaryCard from '../../components/SummaryCard.jsx'
import { useApp } from '../../context/AppContext.jsx'

const NEED_ICON = { drink: 'drink', eat: 'eat', toilet: 'toilet' }

export default function NeedsSummaryScreen() {
  const { t, draft, nav, back, reset, send } = useApp()
  const detail = draft.need ? t.need[draft.need] : ''

  const onSend = () => {
    send({ kind: 'need', need: draft.need, urgent: false })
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
      <SummaryCard icon={NEED_ICON[draft.need] || 'need'} category={t.summary_need} detail={detail} />
    </Screen>
  )
}
