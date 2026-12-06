# Pacient komunikátor

Komunikačná aplikácia pre **nehovoriacich pacientov v nemocnici** — konkrétne pre
dospelých s **afáziou po cievnej mozgovej príhode (NCMP)**. Umožňuje pacientovi
jednoducho vyjadriť **bolesť, potreby a súhlas** zdravotníckemu personálu bez
nutnosti rozprávať alebo písať.

Implementovaný prototyp (3. odovzdávka) vychádza z digitálneho prototypu
navrhnutého v Simple Design System a z výsledkov vlastného testovania.

---

## Inštalácia a spustenie

Potrebné je [Node.js](https://nodejs.org/) verzie 18 alebo vyššej.

```bash
# 1. Inštalácia závislostí
npm install

# 2. Spustenie vývojového servera
npm run dev
# aplikácia beží na http://localhost:5173

# 3. Produkčný build (voliteľné)
npm run build
npm run preview
```

---

## Video

📹 **Prezentácia prototypu (max. 3 min):** https://youtu.be/Zatifpjo2xY

Video ukazuje hlavný scenár (nahlásenie bolesti), problémový scenár
(núdzové privolanie pomoci) a responzivitu aplikácie.

---

## Scenáre

### Hlavný scenár — nahlásenie bolesti
Hlavná obrazovka → **Bolesť** → výber miesta na schéme tela → druh bolesti →
sila bolesti → kontrola súhrnu → **Odoslať zdravotníkovi** → potvrdenie.

Doplnkové toky pacienta: **Potrebujem** (piť / jesť / toaleta) a **Áno / Nie**
(odpoveď na otázku zdravotníka).

### Problémový / neštandardný scenár — núdzové privolanie
Na hlavnej obrazovke je vždy dostupné červené tlačidlo **„Potrebujem pomoc“**.
Jedným stlačením okamžite odošle núdzovú správu a zobrazí potvrdenie
„Zdravotník je na ceste“ — bez prechádzania krokmi. Núdzová správa sa
v pohľade zdravotníka zvýrazní červenou farbou.

Druhým neštandardným stavom je odpoveď na otázku, kde pacient nemusí vedieť
odpovedať jednoznačne — okrem „Áno/Nie“ sú dostupné aj možnosti **„Neviem“**
a **„Potrebujem viac času“**.

### Pohľad zdravotníka
Prepínač **Pacient / Zdravotník** v hlavičke prepína na druhú perspektívu:
zoznam prijatých správ od pacienta (núdzové volanie a veľmi silná bolesť sú
zvýraznené červenou) a možnosť položiť pacientovi otázku. Položená otázka sa
pacientovi zobrazí na obrazovke **Áno / Nie** (dlaždica sa zvýrazní) a jeho
odpoveď sa vráti zdravotníkovi aj s textom otázky.

---

## Technické riešenie

- **React 18 + Vite** — modulárna štruktúra založená na komponentoch.
- **Dizajnový systém** — jednotné dizajnové tokeny (`src/styles/tokens.css`)
  odvodené zo Simple Design System: farby, typografia, medzery, polomery.
  Farby, písmo a medzery berú komponenty výhradne z tokenov.
- **Responzivita** — mobile-first; na širších obrazovkách sa rozhranie
  zobrazí v ráme telefónu, na mobile vyplní celý výrez.
- **Prístupnosť** — veľké dotykové ciele (≥ 56 px), výrazný kontrast,
  sémantické tlačidlá, `aria-pressed` / `aria-checked` pri výbere,
  dialógy so zatváraním cez Esc a vrátením fokusu,
  výber miesta bolesti dostupný aj klávesnicou (mriežka tlačidiel),
  viditeľný fokus pre klávesnicu, `aria-live` pri potvrdení odoslania,
  rešpektovanie `prefers-reduced-motion`, prepínanie `lang` dokumentu.
- **Viacjazyčnosť** — SK / EN / UA (`src/i18n.js`).
- **Dáta** — simulované lokálne dáta v pamäti (`src/context/AppContext.jsx`).
  Backend ani databáza nie sú potrebné.

### Štruktúra projektu

```
src/
  components/      opakovane použiteľné komponenty (Button, Tile, OptionRow,
                   BodyMap, Overlay, SummaryCard, MessageItem, PhoneFrame …)
  screens/
    patient/       obrazovky pacienta (Home, Body, PainType, PainIntensity,
                   PainSummary, Needs, NeedsSummary, Consent, Sent)
    staff/         obrazovky zdravotníka (Inbox, AskQuestion)
    overlays/      prekrytia (Help, Language)
  context/         globálny stav a navigácia (AppContext)
  styles/          dizajnové tokeny a globálne štýly
  i18n.js          preklady SK / EN / UA
  messages.js      lokalizácia správ pre pohľad zdravotníka
```

---

## Reflexia

### Najdôležitejšie zmeny oproti digitálnemu prototypu

- **Trvalé tlačidlo „Potrebujem pomoc“** na hlavnej obrazovke. V digitálnom
  prototype bola núdzová funkcia ľahko prehliadnuteľná; teraz je vždy viditeľná
  a funguje jedným stlačením.
- **Možnosti „Neviem“ a „Potrebujem viac času“** pri otázke zdravotníka. Samotné
  „Áno / Nie“ bolo pre pacienta s afáziou príliš obmedzujúce.
- **Mriežka s názvami častí tela** popri siluete, pretože malé oblasti na siluete
  sa ťažko trafia.
- **Samostatná obrazovka potvrdenia** po odoslaní, aby pacient vedel, že správa
  odišla.
- **Väčšie dotykové ciele (≥ 56 px) a väčšie písmo** a **prepínač jazyka**
  SK / EN / UA.
- **Funkčný pohľad zdravotníka** — otázka položená zdravotníkom sa skutočne
  doručí pacientovi a odpoveď sa vráti späť.

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne

Tok nahlásenia bolesti som rozdelil na viacero samostatných krokov
(miesto → druh → sila → súhrn) v domnení, že viac detailov pomôže zdravotníkovi
lepšie reagovať. Pri vlastnom testovaní som zistil, že cesta k odoslaniu je
príliš dlhá — pacient musí prejsť piatimi obrazovkami, a pre človeka s afáziou
je každý krok navyše kognitívna záťaž. Vhodnejšie by bolo umožniť odoslanie už
po výbere miesta a druh a silu bolesti ponúknuť ako nepovinné.

### Ktorý problém zostal nevyriešený

Výber miesta bolesti priamo na siluete tela je stále nepresný. Menšie a blízke
oblasti (ruka verzus hrudník) sa na dotyk ťažko trafia, čo je problém najmä pre
pacientov s obmedzenou motorikou po NCMP. Mriežka s názvami častí tela je
spoľahlivá alternatíva, no skutočne prístupný výber priamo na siluete
(zväčšenie oblasti, potvrdzovací krok) som nestihol dotiahnuť. Na desktope sa
aplikácia zobrazuje iba v ráme telefónu — samostatné rozloženie pre tablet
(napr. pre zdravotníka) som nevytvoril.

### Čo by som v ďalšej iterácii testoval alebo zmenil

1. Porovnal by som skrátený „jednokrokový“ režim bolesti so súčasným
   viackrokovým — čas do odoslania a počet chýb.
2. Otestoval by som väčšie dotykové zóny na siluete s potvrdením výberu.
3. Testovanie som doteraz robil iba sám. Ďalší test by som urobil s inými
   ľuďmi, ideálne s cieľovou skupinou (pacienti s afáziou a zdravotnícky
   personál), pretože ja ako autor poznám tok aplikácie a ťažkosti reálnych
   pacientov nedokážem verne odhaliť.

---
## Deklarácia o použití generatívnej AI

**Použitie AI:** Áno

**Nástroje:** Claude (Anthropic), cez Claude Code.

**Účely:**
- formulovanie textov používateľského rozhrania a prekladov (SK / EN / UA),
- kontrola prístupnosti a responzivity,
- pomoc s textom README a s osnovou videa.

**Kritické posúdenie:**

Koncepčné rozhodnutia (téma, cieľová skupina, scenáre, tok aplikácie,
interpretácia testovania) a konečná kontrola kódu sú moje. Výsledky testovania
pochádzajú z môjho vlastného testovania, AI ich nevymýšľala.
