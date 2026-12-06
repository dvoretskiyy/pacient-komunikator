import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import Tile from '../../components/Tile.jsx'
import Button from '../../components/Button.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function HomeScreen() {
  const { t, nav, setDraft, openOverlay, send, question } = useApp()

  const startPain = () => {
    setDraft({ kind: 'pain', bodyPart: null, painType: null, intensity: null })
    nav('body')
  }
  const startNeed = () => {
    setDraft({ kind: 'need', need: null })
    nav('needs')
  }
  const startConsent = () => {
    setDraft({ kind: 'consent', consent: null })
    nav('consent')
  }
  const callHelp = () => {
    send({ kind: 'help', urgent: true })
    openOverlay('help')
  }

  return (
    <Screen
      header={<TopBar title={t.greeting} />}
      footer={
        <Button variant="danger" icon="help" onClick={callHelp}>
          {t.help}
        </Button>
      }
    >
      <Tile icon="pain" title={t.tile_pain} subtitle={t.tile_pain_sub} onClick={startPain} />
      <Tile icon="need" title={t.tile_need} subtitle={t.tile_need_sub} onClick={startNeed} />
      <Tile
        icon="consent"
        title={t.tile_consent}
        subtitle={question ? t.question_new : t.tile_consent_sub}
        highlight={Boolean(question)}
        onClick={startConsent}
      />
    </Screen>
  )
}
