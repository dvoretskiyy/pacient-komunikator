import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import Button from '../../components/Button.jsx'
import BodyMap from '../../components/BodyMap.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function BodyScreen() {
  const { t, draft, setDraft, nav } = useApp()

  return (
    <Screen
      header={<TopBar title={t.body_title} showBack />}
      footer={
        <Button
          variant="primary"
          disabled={!draft.bodyPart}
          onClick={() => nav('painType')}
          aria-disabled={!draft.bodyPart}
        >
          {t.cont}
        </Button>
      }
    >
      <BodyMap
        labels={{ title: t.body_title, body_selected: t.body_selected, body: t.body }}
        selected={draft.bodyPart}
        onSelect={(part) => setDraft({ bodyPart: part })}
      />
    </Screen>
  )
}
