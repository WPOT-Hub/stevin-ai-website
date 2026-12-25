'use client'

import { useState } from 'react'
import { STEVIN_PAKKET_JAAR, WERKSPOT_LEADPRIJS } from '@/data/werkspot-alternatief'

// W-973: de rekensom. Alles komt uit de getallen van de bezoeker zelf. De
// voorbeeldgetallen zijn voorbeelden en staan zo in de tekst. Er wordt niets
// naar een server gestuurd en niets bewaard.

const eur = (n: number) =>
  Number.isFinite(n) ? n.toLocaleString('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }) : '-'
const getal = (s: string) => {
  const n = Number(s.replace(/[€\s.]/g, '').replace(',', '.'))
  return Number.isFinite(n) && n >= 0 ? n : 0
}

function Veld({
  label,
  hulp,
  waarde,
  zet,
  eenheid,
}: {
  label: string
  hulp?: string
  waarde: string
  zet: (v: string) => void
  eenheid?: string
}) {
  return (
    <label className="block">
      <span className="block font-display text-[15px] font-bold text-primary">{label}</span>
      {hulp ? <span className="mt-1 block text-[14px] leading-[1.45] text-[#5A6A85]">{hulp}</span> : null}
      <span className="mt-2 flex items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          value={waarde}
          onChange={(e) => zet(e.target.value)}
          className="w-full rounded-lg border border-border bg-white px-4 py-3 text-[18px] text-primary outline-none focus:border-accent"
        />
        {eenheid ? <span className="shrink-0 text-[15px] text-[#5A6A85]">{eenheid}</span> : null}
      </span>
    </label>
  )
}

function Uitkomst({ t, w, d }: { t: string; w: string; d?: string }) {
  return (
    <div className="border-t border-border pt-5">
      <p className="m-0 text-[14px] font-semibold uppercase tracking-[0.06em] text-[#5A6A85]">{t}</p>
      <p className="m-0 mt-2 font-display text-[32px] font-extrabold text-primary" style={{ letterSpacing: '-0.02em' }}>
        {w}
      </p>
      {d ? <p className="m-0 mt-2 max-w-[460px] text-[15px] leading-[1.5] text-[#2A3A54]">{d}</p> : null}
    </div>
  )
}

export default function WerkspotRekensom({ voorbeeld }: { voorbeeld: { leads: number; prijs: number; gewonnen: number } }) {
  const [leads, setLeads] = useState(String(voorbeeld.leads))
  const [prijs, setPrijs] = useState(String(voorbeeld.prijs))
  const [gewonnen, setGewonnen] = useState(String(voorbeeld.gewonnen))
  const [waarde, setWaarde] = useState('')
  const [delen, setDelen] = useState('4')
  const [budget, setBudget] = useState('500')
  const [aanname, setAanname] = useState('')

  const n = getal(leads)
  const p = getal(prijs)
  const w = getal(gewonnen)
  const ow = getal(waarde)
  const k = Math.max(1, getal(delen))
  const b = getal(budget)
  const a = getal(aanname)

  const maand = n * p
  const perOpdracht = w > 0 ? maand / w : NaN
  const winPct = n > 0 ? Math.min(100, Math.round((w / n) * 100)) : 0
  const eigenMaand = STEVIN_PAKKET_JAAR + b
  const breakEven = Number.isFinite(perOpdracht) && perOpdracht > 0 ? eigenMaand / perOpdracht : NaN
  const eigenPerOpdracht = a > 0 ? eigenMaand / a : NaN

  return (
    <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,420px)_1fr]">
      <div className="flex flex-col gap-6">
        <p className="m-0 rounded-lg bg-[#F3F7FF] px-4 py-3 text-[14px] leading-[1.5] text-[#2A3A54]">
          De getallen die erin staan zijn een voorbeeld. Vervang ze door die van jou. De prijs van een lead zie je in de Werkspot-app voordat je
          reageert.
        </p>
        <Veld label="Leads die je per maand koopt" waarde={leads} zet={setLeads} eenheid="leads" />
        <Veld
          label="Gemiddelde prijs per lead"
          hulp={`Werkspot noemt zelf een bandbreedte van ${eur(WERKSPOT_LEADPRIJS.van)} tot ${eur(WERKSPOT_LEADPRIJS.tot)}, afhankelijk van vak en klus. Excl. btw.`}
          waarde={prijs}
          zet={setPrijs}
          eenheid="euro"
        />
        <Veld label="Opdrachten die je per maand wint" hulp="Alleen de klussen die je echt hebt uitgevoerd." waarde={gewonnen} zet={setGewonnen} eenheid="opdrachten" />
        <Veld
          label="Gemiddelde waarde van een opdracht (mag je leeg laten)"
          waarde={waarde}
          zet={setWaarde}
          eenheid="euro"
        />
        <Veld
          label="Met hoeveel bedrijven deel je dezelfde aanvraag?"
          hulp="Bureaus noemen 3 tot 5. Werkspot noemt in de FAQ geen aantal. Vul in wat jij in de app ziet."
          waarde={delen}
          zet={setDelen}
          eenheid="bedrijven"
        />
        <Veld
          label="Advertentiebudget voor een eigen kanaal"
          hulp="Gaat rechtstreeks naar Google of Meta, buiten het pakket. Dit bedrag kies jij."
          waarde={budget}
          zet={setBudget}
          eenheid="euro per maand"
        />
        <Veld
          label="Opdrachten per maand uit een eigen kanaal (jouw aanname, mag leeg)"
          hulp="Wij beloven hier geen getal. Vul in wat jij na een jaar realistisch vindt."
          waarde={aanname}
          zet={setAanname}
          eenheid="opdrachten"
        />
      </div>

      <div className="flex flex-col gap-8" aria-live="polite">
        <Uitkomst t="Je betaalt per maand aan leads" w={eur(maand)} d={`Dat is ${eur(maand * 12)} per jaar. Stop je met betalen, dan stopt ook de stroom aanvragen.`} />
        <Uitkomst
          t="Een gewonnen opdracht kost je"
          w={eur(perOpdracht)}
          d={
            ow > 0 && Number.isFinite(perOpdracht)
              ? `Dat is ${Math.round((perOpdracht / ow) * 100)} procent van de ${eur(ow)} die zo'n opdracht gemiddeld oplevert, nog voor je materiaal en uren.`
              : 'Alle leads die je betaalt, ook de leads waar je niets mee deed, gedeeld door de opdrachten die je won.'
          }
        />
        <Uitkomst
          t="Van elke 100 leads win je er"
          w={String(Math.round(winPct))}
          d={`De andere ${100 - Math.round(winPct)} betaal je wel. Als ${k} bedrijven dezelfde aanvraag kopen, wordt er ${eur(p * k)} aan die ene aanvraag betaald.`}
        />
        <Uitkomst
          t="Een eigen kanaal kost per maand"
          w={eur(eigenMaand)}
          d={`Het pakket van Stevin.AI vanaf ${eur(STEVIN_PAKKET_JAAR)} per maand bij een jaarcontract, exclusief btw, plus jouw advertentiebudget. Per maand betalen kan ook en kost iets meer.`}
        />
        <Uitkomst
          t="Even duur per opdracht als nu bij"
          w={Number.isFinite(breakEven) ? `${(Math.round(breakEven * 10) / 10).toLocaleString('nl-NL')} opdrachten per maand` : '-'}
          d="Zoveel opdrachten per maand moet een eigen kanaal opleveren om per opdracht niet duurder te zijn dan Werkspot nu. Dat getal is een grens, geen belofte."
        />
        {Number.isFinite(eigenPerOpdracht) ? (
          <Uitkomst
            t="Met jouw aanname kost een opdracht"
            w={eur(eigenPerOpdracht)}
            d={`Bij ${a.toLocaleString('nl-NL')} opdrachten per maand. Tegenover ${eur(perOpdracht)} bij Werkspot. Het verschil met Werkspot: reviews, je Google-profiel en je site blijven van jou.`}
          />
        ) : null}
      </div>
    </div>
  )
}
