import React from 'react'
import { Screen } from '../../components/Screen.jsx'
import TopBar from '../../components/TopBar.jsx'
import OptionRow from '../../components/OptionRow.jsx'
import { useApp } from '../../context/AppContext.jsx'

const NEEDS = [
  { key: 'drink', icon: 'drink' },
  { key: 'eat', icon: 'eat' },
  { key: 'toilet', icon: 'toilet' },
]

export default function NeedsScreen() {
  const { t, setDraft, nav } = useApp()

  const choose = (key) => {
    setDraft({ need: key })
    nav('needsSummary')
  }

  return (
    <Screen header={<TopBar title={t.need_title} showBack />}>
      {NEEDS.map(({ key, icon }) => (
        <OptionRow
          key={key}
          icon={icon}
          title={t.need[key]}
          subtitle={t.need[`${key}_sub`]}
          onClick={() => choose(key)}
        />
      ))}
    </Screen>
  )
}
