
export const LANGUAGES = [
  { code: 'sk', label: 'Slovenčina', short: 'SK' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ua', label: 'Українська', short: 'UA' },
]

export const strings = {
  sk: {
    greeting: 'Dobrý deň',
    back: 'Späť',
    cont: 'Pokračovať',
    help: 'Potrebujem pomoc',
    cancel: 'Zrušiť',
    send: 'Odoslať zdravotníkovi',
    edit: 'Upraviť',
    close: 'Zavrieť',
    ok: 'Rozumiem',
    language_title: 'Vyberte jazyk',

    tile_pain: 'Bolesť',
    tile_pain_sub: 'Ukážte, kde to bolí',
    tile_need: 'Potrebujem',
    tile_need_sub: 'Voda, jedlo, toaleta',
    tile_consent: 'Áno / Nie',
    tile_consent_sub: 'Odpoveď na otázku',

    body_title: 'Kde to bolí?',
    body_selected: 'Vybrané',
    body: { head: 'Hlava', chest: 'Hrudník', belly: 'Brucho', arm: 'Ruka', leg: 'Noha', back: 'Chrbát' },

    paintype_title: 'Aký druh bolesti?',
    paintype: { sharp: 'Ostrá', dull: 'Tupá', throb: 'Pulzujúca' },

    intensity_title: 'Ako silno to bolí?',
    intensity: { none: 'žiadna', mild: 'mierna', medium: 'stredná', strong: 'silná', severe: 'veľmi silná' },

    summary_title: 'Skontrolujte správu',
    summary_pain: 'Bolesť',
    summary_need: 'Potrebujem',

    need_title: 'Čo potrebujete?',
    need: { drink: 'Piť', drink_sub: 'Voda, nápoj', eat: 'Jesť', eat_sub: 'Jedlo', toilet: 'Toaleta', toilet_sub: '' },

    consent_from: 'Otázka od zdravotníka',
    consent_q: 'Súhlasíte s vyšetrením?',
    consent: { yes: 'Áno', no: 'Nie', dunno: 'Neviem', more_time: 'Potrebujem viac času' },

    sent_title: 'Odoslané',
    sent_sub: 'Zdravotník to uvidí.',
    done: 'Hotovo',

    help_title: 'Zdravotník je na ceste',
    help_sub: 'Vaša požiadavka bola odoslaná.',

    role_patient: 'Pacient',
    role_staff: 'Zdravotník',
    staff_inbox: 'Správy od pacienta',
    staff_new: 'nové',
    staff_ask: 'Položiť otázku',
    staff_ask_title: 'Položiť otázku',
    staff_send_patient: 'Odoslať pacientovi',
    staff_calls: 'pacient volá zdravotníka',
    question_new: 'Nová otázka od zdravotníka',
    staff_waiting: 'Čaká na odpoveď pacienta',
    staff_answer_to: 'Odpoveď na',
    staff_q: { consent: 'Súhlasíte s vyšetrením?', pain: 'Máte bolesti?', drink: 'Potrebujete piť?' },
  },

  en: {
    greeting: 'Hello',
    back: 'Back',
    cont: 'Continue',
    help: 'I need help',
    cancel: 'Cancel',
    send: 'Send to nurse',
    edit: 'Edit',
    close: 'Close',
    ok: 'Got it',
    language_title: 'Choose language',

    tile_pain: 'Pain',
    tile_pain_sub: 'Show where it hurts',
    tile_need: 'I need',
    tile_need_sub: 'Water, food, toilet',
    tile_consent: 'Yes / No',
    tile_consent_sub: 'Answer a question',

    body_title: 'Where does it hurt?',
    body_selected: 'Selected',
    body: { head: 'Head', chest: 'Chest', belly: 'Belly', arm: 'Arm', leg: 'Leg', back: 'Back' },

    paintype_title: 'What kind of pain?',
    paintype: { sharp: 'Sharp', dull: 'Dull', throb: 'Throbbing' },

    intensity_title: 'How strong is the pain?',
    intensity: { none: 'none', mild: 'mild', medium: 'moderate', strong: 'strong', severe: 'very strong' },

    summary_title: 'Check the message',
    summary_pain: 'Pain',
    summary_need: 'I need',

    need_title: 'What do you need?',
    need: { drink: 'Drink', drink_sub: 'Water, beverage', eat: 'Eat', eat_sub: 'Food', toilet: 'Toilet', toilet_sub: '' },

    consent_from: 'Question from nurse',
    consent_q: 'Do you agree to the examination?',
    consent: { yes: 'Yes', no: 'No', dunno: "I don't know", more_time: 'I need more time' },

    sent_title: 'Sent',
    sent_sub: 'The nurse will see it.',
    done: 'Done',

    help_title: 'Help is on the way',
    help_sub: 'Your request was sent.',

    role_patient: 'Patient',
    role_staff: 'Nurse',
    staff_inbox: 'Messages from patient',
    staff_new: 'new',
    staff_ask: 'Ask a question',
    staff_ask_title: 'Ask a question',
    staff_send_patient: 'Send to patient',
    staff_calls: 'patient is calling the nurse',
    question_new: 'New question from nurse',
    staff_waiting: 'Waiting for patient answer',
    staff_answer_to: 'Answer to',
    staff_q: { consent: 'Do you agree to the examination?', pain: 'Are you in pain?', drink: 'Do you need to drink?' },
  },

  ua: {
    greeting: 'Доброго дня',
    back: 'Назад',
    cont: 'Далі',
    help: 'Потрібна допомога',
    cancel: 'Скасувати',
    send: 'Надіслати медсестрі',
    edit: 'Змінити',
    close: 'Закрити',
    ok: 'Зрозуміло',
    language_title: 'Виберіть мову',

    tile_pain: 'Біль',
    tile_pain_sub: 'Покажіть, де болить',
    tile_need: 'Мені потрібно',
    tile_need_sub: 'Вода, їжа, туалет',
    tile_consent: 'Так / Ні',
    tile_consent_sub: 'Відповідь на питання',

    body_title: 'Де болить?',
    body_selected: 'Вибрано',
    body: { head: 'Голова', chest: 'Груди', belly: 'Живіт', arm: 'Рука', leg: 'Нога', back: 'Спина' },

    paintype_title: 'Який характер болю?',
    paintype: { sharp: 'Гострий', dull: 'Тупий', throb: 'Пульсуючий' },

    intensity_title: 'Наскільки сильно болить?',
    intensity: { none: 'немає', mild: 'слабкий', medium: 'помірний', strong: 'сильний', severe: 'дуже сильний' },

    summary_title: 'Перевірте повідомлення',
    summary_pain: 'Біль',
    summary_need: 'Мені потрібно',

    need_title: 'Що вам потрібно?',
    need: { drink: 'Пити', drink_sub: 'Вода, напій', eat: 'Їсти', eat_sub: 'Їжа', toilet: 'Туалет', toilet_sub: '' },

    consent_from: 'Питання від медсестри',
    consent_q: 'Ви згодні на обстеження?',
    consent: { yes: 'Так', no: 'Ні', dunno: 'Не знаю', more_time: 'Потрібно більше часу' },

    sent_title: 'Надіслано',
    sent_sub: 'Медсестра це побачить.',
    done: 'Готово',

    help_title: 'Допомога вже йде',
    help_sub: 'Ваш запит надіслано.',

    role_patient: 'Пацієнт',
    role_staff: 'Медсестра',
    staff_inbox: 'Повідомлення від пацієнта',
    staff_new: 'нових',
    staff_ask: 'Поставити питання',
    staff_ask_title: 'Поставити питання',
    staff_send_patient: 'Надіслати пацієнту',
    staff_calls: 'пацієнт викликає медсестру',
    question_new: 'Нове питання від медсестри',
    staff_waiting: 'Очікує відповіді пацієнта',
    staff_answer_to: 'Відповідь на',
    staff_q: { consent: 'Ви згодні на обстеження?', pain: 'Вам боляче?', drink: 'Вам потрібно пити?' },
  },
}
