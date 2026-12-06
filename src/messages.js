
export function describeMessage(t, msg) {
  switch (msg.kind) {
    case 'pain':
      return {
        icon: 'pain',
        title: t.summary_pain,
        detail: [msg.bodyPart && t.body[msg.bodyPart], msg.intensity && t.intensity[msg.intensity], msg.painType && t.paintype[msg.painType]]
          .filter(Boolean)
          .join(' · '),
      }
    case 'need':
      return { icon: 'need', title: t.summary_need, detail: msg.need ? t.need[msg.need] : '' }
    case 'consent':
      return {
        icon: 'consent',
        title: msg.question ? `${t.staff_answer_to}: ${t.staff_q[msg.question]}` : t.tile_consent,
        detail: msg.consent ? t.consent[msg.consent] : '',
      }
    case 'help':
      return { icon: 'bell', title: t.help, detail: t.staff_calls }
    default:
      return { icon: 'need', title: '', detail: '' }
  }
}
