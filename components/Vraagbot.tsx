'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocale } from 'next-intl'
import { usePathname } from '@/i18n/navigation'
import { MessageCircle, Phone, Send, Star, X } from 'lucide-react'
import { pushDataLayerEvent } from '@/lib/datalayer'
import { generateEventId, getLeadContext, pushConversionEvent } from '@/lib/tracking'
import { TELEFOON } from '@/lib/telefoon'
import { Turnstile, TURNSTILE_SITEKEY } from '@/components/Turnstile'

/**
 * W-752: de vraagbot, een klein bolletje rechtsonder.
 *
 * Alles wat de bot weet en mag, staat in de Hub (src/core/vraagbot/kennis.ts).
 * Hier staat alleen het venster: geen sleutel, geen prompt, geen model.
 *
 * Zichtbaar voor iedereen sinds 7 nov 2026 (Koen: "hij staat nog niet op de
 * website"). Uitzetten zonder codewijziging: NEXT_PUBLIC_VRAAGBOT=uit in
 * Vercel, dan alleen nog voor wie de site met ?vraagbot=1 opende.
 *
 * Events (REGEL 7, elk te bewijzen in GA4): chat_open, chat_vraag,
 * chat_uitnodiging, chat_naar_mens (formulier of bellen), chat_naar_whatsapp,
 * chat_gegevens (pas na een geslaagde inzending).
 */

const API = (process.env.NEXT_PUBLIC_VRAAGBOT_API ?? 'https://hub.stevin.ai/api/vraagbot').replace(/\/$/, '')
const ZICHTBAAR_VOOR_IEDEREEN = process.env.NEXT_PUBLIC_VRAAGBOT !== 'uit'
// In de chat internationaal, ook handig voor Belgen (Koen, 7 nov 2026).
const NUMMER_INTERNATIONAAL = '+31 76 201 0000'
const SLEUTEL_TEST = 'stevin_vraagbot'
const SLEUTEL_GESPREK = 'stevin_vraagbot_gesprek'
const SLEUTEL_BERICHTEN = 'stevin_vraagbot_berichten'
const SLEUTEL_TIJD = 'stevin_vraagbot_tijd'
const SLEUTEL_GEOPEND = 'stevin_vraagbot_geopend'
const SLEUTEL_WOLK_WEG = 'stevin_vraagbot_wolk_weg'
const SLEUTEL_TIK = 'stevin_vraagbot_tik'
const BEWAAR_MS = 24 * 60 * 60 * 1000
// Google-profiel van Stevin.AI. De score komt uit de Hub (W-984, GET /api/vraagbot/score), die hem
// zelf uit Google leest. Geen verse score, dan tonen we hem niet: nooit een oud getal (REGEL 3).
const GOOGLE_LINK = 'https://g.page/r/CbytWPRGeGufEBM'

type Taal = 'nl' | 'en'
type Bericht = { van: 'bot' | 'bezoeker'; tekst: string; knoppen?: boolean }

const T = {
  nl: {
    open: 'Stel een vraag',
    titel: 'Stel een vraag',
    sluit: 'Sluiten',
    opening: 'Ik ben de AI-assistent van Stevin.AI. Ik beantwoord vragen over wat we doen en wat het kost. Wil je liever iemand spreken, dan kan dat altijd.',
    plaats: 'Typ je vraag',
    stuur: 'Versturen',
    bezig: 'Even denken',
    gegevens: 'Laat je gegevens achter',
    bel: `Bel ${NUMMER_INTERNATIONAAL}`,
    whatsapp: 'WhatsApp',
    startKosten: 'Wat kost het?',
    startCase: 'Bekijk een klantcase',
    startKennismaken: 'Plan een kennismaking',
    reviews: (score: string) => `${score} op Google`,
    reviewsBalk: 'Onze reviews op Google',
    wolk: 'Hoi! Waar kan ik je mee helpen?',
    wolkWeg: 'Verbergen',
    nieuw: '1 nieuw bericht',
    naam: 'Naam',
    email: 'Mailadres',
    telefoon: 'Telefoon (mag leeg)',
    bedrijf: 'Bedrijf of website (mag leeg)',
    toestemming: 'Jullie mogen contact met me opnemen over mijn vraag.',
    verstuur: 'Verstuur',
    privacy: 'Privacy',
    fout: `Dat lukte niet. Bel ${NUMMER_INTERNATIONAAL}.`,
    terug: 'Terug naar de chat',
  },
  en: {
    open: 'Ask a question',
    titel: 'Ask a question',
    sluit: 'Close',
    opening: 'I am the AI assistant of Stevin.AI. I answer questions about what we do and what it costs. If you would rather talk to a person, that is always possible.',
    plaats: 'Type your question',
    stuur: 'Send',
    bezig: 'Thinking',
    gegevens: 'Leave your details',
    bel: `Call ${NUMMER_INTERNATIONAAL}`,
    whatsapp: 'WhatsApp',
    startKosten: 'What does it cost?',
    startCase: 'See a client case',
    startKennismaken: 'Book an introduction',
    reviews: (score: string) => `${score} on Google`,
    reviewsBalk: 'Our reviews on Google',
    wolk: 'Hi! What can I help you with?',
    wolkWeg: 'Hide',
    nieuw: '1 new message',
    naam: 'Name',
    email: 'Email',
    telefoon: 'Phone (optional)',
    bedrijf: 'Company or website (optional)',
    toestemming: 'You may contact me about my question.',
    verstuur: 'Send',
    privacy: 'Privacy',
    fout: `That did not work. Call ${NUMMER_INTERNATIONAAL}.`,
    terug: 'Back to the chat',
  },
} as const

function leesOpslag(soort: 'local' | 'session', sleutel: string): string {
  try {
    return (soort === 'local' ? window.localStorage : window.sessionStorage).getItem(sleutel) ?? ''
  } catch {
    return ''
  }
}

function schrijfOpslag(soort: 'local' | 'session', sleutel: string, waarde: string | null): void {
  try {
    const o = soort === 'local' ? window.localStorage : window.sessionStorage
    if (waarde === null) o.removeItem(sleutel)
    else o.setItem(sleutel, waarde)
  } catch {
    /* privévenster of geblokkeerde opslag: het venster werkt dan zonder geheugen */
  }
}

export default function Vraagbot() {
  const locale = useLocale()
  const taal: Taal = locale === 'en' ? 'en' : 'nl'
  const t = T[taal]
  const [zichtbaar, setZichtbaar] = useState(ZICHTBAAR_VOOR_IEDEREEN)
  const [open, setOpen] = useState(false)
  const [berichten, setBerichten] = useState<Bericht[]>([{ van: 'bot', tekst: T[taal].opening }])
  const [invoer, setInvoer] = useState('')
  const [bezig, setBezig] = useState(false)
  const [gesloten, setGesloten] = useState(false)
  const [whatsapp, setWhatsapp] = useState<string>(TELEFOON.whatsapp)
  const [formulier, setFormulier] = useState(false)
  // Rood bolletje met 1 op de knop tot iemand de chat een keer heeft geopend, net als een gemist bericht.
  // Staat er een formulier in beeld (data-chat-wijkt), dan wijken de knop en het wolkje:
  // ze lagen anders over de velden en de verzendknop. Voorbij het formulier zijn ze terug.
  const [wijkt, setWijkt] = useState(false)
  const pad = usePathname()
  useEffect(() => {
    setWijkt(false)
    const el = document.querySelector('[data-chat-wijkt]')
    if (!el) return
    const kijker = new IntersectionObserver(([e]) => setWijkt(e.isIntersecting))
    kijker.observe(el)
    return () => kijker.disconnect()
  }, [pad])
  const [ongelezen, setOngelezen] = useState(false)
  const [score, setScore] = useState<string | null>(null)
  useEffect(() => {
    if (!zichtbaar) return
    let weg = false
    fetch(`${API}/score`, { credentials: 'omit' })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { ok?: boolean; score?: unknown } | null) => {
        if (weg || !j?.ok || typeof j.score !== 'number') return
        const tekst = j.score.toFixed(1)
        setScore(taal === 'en' ? tekst : tekst.replace('.', ','))
      })
      .catch(() => undefined) // geen score is geen fout voor de bezoeker: knop en balk blijven dan weg
    return () => { weg = true }
  }, [zichtbaar, taal])
  useEffect(() => { setOngelezen(leesOpslag('local', SLEUTEL_GEOPEND) !== '1') }, [])
  // Wolkje met de startknoppen boven de dichte knop, na een paar tellen, tot iemand de chat opent of het wegklikt.
  const [wolk, setWolk] = useState(false)
  useEffect(() => {
    if (leesOpslag('local', SLEUTEL_GEOPEND) === '1' || leesOpslag('session', SLEUTEL_WOLK_WEG) === '1') return
    const timer = window.setTimeout(() => setWolk(true), 4000)
    return () => window.clearTimeout(timer)
  }, [])
  // Wie het wolkje niet krijgt (chat al eens geopend, wolkje weggeklikt, of telefoon), krijgt na 8 tellen
  // een keer per bezoek een korte tik op de knop (Koen 9 dec: "na hoeveel seconden doet hij iets").
  const [tik, setTik] = useState(false)
  useEffect(() => {
    if (leesOpslag('session', SLEUTEL_TIK) === '1') return
    const wolkKomt = leesOpslag('local', SLEUTEL_GEOPEND) !== '1' && leesOpslag('session', SLEUTEL_WOLK_WEG) !== '1' && window.matchMedia('(min-width: 640px)').matches
    if (wolkKomt) return
    const timer = window.setTimeout(() => { setTik(true); schrijfOpslag('session', SLEUTEL_TIK, '1') }, 8000)
    return () => window.clearTimeout(timer)
  }, [])
  const gesprekId = useRef('')
  const lijst = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ZICHTBAAR_VOOR_IEDEREEN) return
    const p = new URLSearchParams(window.location.search).get('vraagbot')
    if (p === '1') schrijfOpslag('local', SLEUTEL_TEST, '1')
    if (p === '0') schrijfOpslag('local', SLEUTEL_TEST, null)
    setZichtbaar(leesOpslag('local', SLEUTEL_TEST) === '1')
  }, [])

  // Wegklikken, verder klikken op de site of herladen: het gesprek blijft staan
  // tot een dag na de laatste vraag (Koen, 7 nov 2026).
  const hersteld = useRef(false)
  useEffect(() => {
    // Na een dag begint een nieuw gesprek; tot dan blijft het staan, ook na
    // het sluiten van het tabblad (Koen, 7 nov 2026).
    const tijd = Number(leesOpslag('local', SLEUTEL_TIJD) || 0)
    if (!tijd || Date.now() - tijd > BEWAAR_MS) {
      schrijfOpslag('local', SLEUTEL_GESPREK, null)
      schrijfOpslag('local', SLEUTEL_BERICHTEN, null)
    }
    gesprekId.current = leesOpslag('local', SLEUTEL_GESPREK)
    try {
      const opgeslagen = JSON.parse(leesOpslag('local', SLEUTEL_BERICHTEN) || 'null')
      if (Array.isArray(opgeslagen) && opgeslagen.length > 0 && gesprekId.current) setBerichten(opgeslagen.slice(-40))
    } catch {
      // kapotte opslag: begin gewoon opnieuw
    }
    hersteld.current = true
  }, [])

  useEffect(() => {
    // Alleen de begroeting is niets om te bewaren; zo overschrijft de eerste render (ook in Strict Mode) nooit een opgeslagen gesprek.
    if (!hersteld.current || berichten.length < 2) return
    schrijfOpslag('local', SLEUTEL_BERICHTEN, gesprekId.current ? JSON.stringify(berichten.slice(-40)) : null)
  }, [berichten])

  useEffect(() => {
    lijst.current?.scrollTo({ top: lijst.current.scrollHeight })
  }, [berichten, bezig, formulier, open])

  const openen = () => {
    setOpen(true)
    setOngelezen(false)
    setWolk(false)
    schrijfOpslag('local', SLEUTEL_GEOPEND, '1')
    pushDataLayerEvent('chat_open', { chat_pagina: window.location.pathname })
  }

  const naarMens = (soort: 'formulier' | 'bellen') => {
    pushDataLayerEvent('chat_naar_mens', { chat_soort: soort })
    if (soort === 'formulier') setFormulier(true)
    // Een tel:-link neemt niets mee. Zo weet de Hub dat dit gesprek gaat bellen, en hoort Koen de vraag
    // als hij opneemt (W-748). keepalive: de pagina mag weg zijn voordat dit klaar is. Alleen het gesprek-ID.
    if (soort === 'bellen' && gesprekId.current) {
      fetch(`${API}/bel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        keepalive: true,
        body: JSON.stringify({ gesprekId: gesprekId.current }),
      }).catch(() => undefined)
    }
  }

  const stuur = async (startvraag?: string) => {
    const vraag = (startvraag ?? invoer).trim()
    if (!vraag || bezig || gesloten) return
    if (startvraag === undefined) setInvoer('')
    setBerichten((b) => [...b, { van: 'bezoeker', tekst: vraag }])
    setBezig(true)
    pushDataLayerEvent('chat_vraag', { chat_nummer: berichten.filter((b) => b.van === 'bezoeker').length + 1 })
    try {
      const res = await fetch(`${API}/vraag`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({ gesprekId: gesprekId.current || undefined, vraag: vraag.slice(0, 500), taal, pagina: window.location.pathname }),
      })
      const j: Record<string, unknown> = await res.json().catch(() => ({}))
      const tekst = typeof j.antwoord === 'string' ? j.antwoord : typeof j.melding === 'string' ? j.melding : t.fout
      if (typeof j.gesprekId === 'string') {
        gesprekId.current = j.gesprekId
        schrijfOpslag('local', SLEUTEL_GESPREK, j.gesprekId)
        schrijfOpslag('local', SLEUTEL_TIJD, String(Date.now()))
      }
      if (typeof j.whatsapp === 'string' && j.whatsapp.startsWith('https://wa.me/')) setWhatsapp(j.whatsapp)
      const knoppen = j.uitnodiging === true || !res.ok
      if (j.uitnodiging === true) pushDataLayerEvent('chat_uitnodiging')
      if (j.gesloten === true) {
        setGesloten(true)
        schrijfOpslag('local', SLEUTEL_GESPREK, null)
      }
      setBerichten((b) => [...b, { van: 'bot', tekst, knoppen }])
    } catch {
      setBerichten((b) => [...b, { van: 'bot', tekst: t.fout, knoppen: true }])
    } finally {
      setBezig(false)
    }
  }

  const knop = 'rounded-full border border-[#d6dde8] bg-white px-3 py-1.5 text-[13px] hover:border-[#3D8EFF]'
  const startKnoppen = (plek: 'chat' | 'wolk') => (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => { pushDataLayerEvent('chat_start', { chat_knop: 'kosten', chat_plek: plek }); if (plek === 'wolk') openen(); void stuur(t.startKosten) }} className={knop}>
        {t.startKosten}
      </button>
      <a href={taal === 'en' ? '/en/case-studies' : '/case-studies'} onClick={() => pushDataLayerEvent('chat_start', { chat_knop: 'case', chat_plek: plek })} className={knop}>
        {t.startCase}
      </a>
      <a href={taal === 'en' ? '/en/kennismaking' : '/kennismaking'} onClick={() => pushDataLayerEvent('chat_start', { chat_knop: 'kennismaking', chat_plek: plek })} className={knop}>
        {t.startKennismaken}
      </a>
      {score && (
        <a href={GOOGLE_LINK} target="_blank" rel="noopener noreferrer" onClick={() => pushDataLayerEvent('chat_start', { chat_knop: 'reviews', chat_plek: plek })} className={`inline-flex items-center gap-1 ${knop}`}>
          <Star className="h-3.5 w-3.5 fill-white text-[#3D8EFF]" aria-hidden />
          {t.reviews(score)}
        </a>
      )}
    </div>
  )

  if (!zichtbaar) return null

  return (
    <>
      {!open && !wijkt && (
        <button
          type="button"
          onClick={openen}
          onAnimationEnd={() => setTik(false)}
          aria-label={t.open}
          className={`vraagbot-knop fixed bottom-24 right-4 z-50 flex items-center gap-2${wolk ? ' sm:hidden' : ''}${tik ? ' vraagbot-tik' : ''} rounded-full border border-[#d6dde8] bg-white px-4 py-3 text-[14px] font-medium text-[#1f2933] shadow-[0_8px_24px_rgba(15,23,42,0.18)] transition hover:border-[#3D8EFF] lg:bottom-6 lg:right-6`}
        >
          <MessageCircle className="h-4 w-4 text-[#3D8EFF]" aria-hidden />
          {/* Een pagina met een eigen belbalk onderaan kan dit label, of de hele knop, op telefoons verbergen (ps5-actie). */}
          <span className="vraagbot-label">{t.open}</span>
          {ongelezen && (
            <span aria-label={t.nieuw} className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#d23f57] text-[13px] font-bold text-white ring-2 ring-white">1</span>
          )}
        </button>
      )}
      {/* Op tablet en groter vervangt dit wolkje de knop: een kaart met begroeting, startknoppen en onderaan de knop zelf (Koen 9 dec: niet uit twee delen). */}
      {!open && wolk && !wijkt && (
        <div className="vraagbot-wolk fixed bottom-24 right-4 z-50 hidden w-[340px] overflow-visible rounded-[14px] border border-[#d6dde8] bg-white text-[#1f2933] shadow-[0_12px_40px_rgba(15,23,42,0.25)] sm:block lg:bottom-6 lg:right-6">
          {ongelezen && (
            <span aria-label={t.nieuw} className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#d23f57] text-[13px] font-bold text-white ring-2 ring-white">1</span>
          )}
          <div className="p-3">
            <div className="mb-2 flex items-start justify-between gap-2">
              <p className="text-[14px] leading-snug">{t.wolk}</p>
              <button
                type="button"
                aria-label={t.wolkWeg}
                onClick={() => { setWolk(false); schrijfOpslag('session', SLEUTEL_WOLK_WEG, '1'); pushDataLayerEvent('chat_wolk_weg') }}
                className="rounded-full p-0.5 text-slate-400 hover:text-[#1f2933]"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
            {startKnoppen('wolk')}
          </div>
          <button
            type="button"
            onClick={openen}
            className="flex w-full items-center gap-2 rounded-b-[14px] border-t border-[#d6dde8] px-4 py-3 text-left text-[14px] font-medium hover:bg-[#f7f8fa]"
          >
            <MessageCircle className="h-4 w-4 text-[#3D8EFF]" aria-hidden />
            {t.open}
          </button>
        </div>
      )}
      {/* Reviewbalk aan de rand, blijft staan als de chat dicht is (Koen, 9 dec 2026, naar het voorbeeld van een concurrent). Alleen vanaf tabletbreedte. */}
      {score && (
        <a
          href={GOOGLE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => pushDataLayerEvent('reviews_balk_klik')}
          aria-label={`${t.reviewsBalk}: ${score}`}
          className="fixed right-0 top-1/3 z-40 hidden flex-col items-center overflow-hidden rounded-l-[12px] border border-r-0 border-[#d6dde8] bg-white text-[#1f2933] shadow-[0_4px_12px_rgba(15,23,42,0.10)] md:flex"
        >
          <span className="px-1.5 py-3 text-[10px] font-semibold uppercase tracking-wide text-[#1f2933] [writing-mode:vertical-rl] rotate-180">{t.reviewsBalk}</span>
          <span className="flex flex-col items-center gap-0.5 px-1.5 pb-2">
            <Star className="h-3.5 w-3.5 fill-white text-[#3D8EFF]" strokeWidth={2} aria-hidden />
          </span>
          <span className="w-full border-t border-[#3D8EFF]/40 bg-white px-1.5 py-1.5 text-center text-[12px] font-semibold text-[#0a0a0a]">{score}</span>
        </a>
      )}
      {open && (
        <div
          role="dialog"
          aria-label={t.titel}
          className="fixed inset-x-3 bottom-3 z-[55] flex max-h-[80vh] flex-col overflow-hidden rounded-[14px] border border-[#d6dde8] bg-white text-[#1f2933] shadow-[0_12px_40px_rgba(15,23,42,0.25)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[360px]"
        >
          <div className="flex items-center justify-between border-b border-[#d6dde8] px-4 py-3">
            <span className="text-[14px] font-semibold">{t.titel}</span>
            <button type="button" onClick={() => setOpen(false)} aria-label={t.sluit} className="rounded-full p-1 text-slate-500 hover:text-[#1f2933]">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div ref={lijst} className="flex-1 space-y-3 overflow-y-auto bg-[#f7f8fa] px-4 py-4 text-[14px] leading-relaxed" aria-live="polite">
            {berichten.map((b, i) => (
              <div key={i} className={b.van === 'bezoeker' ? 'flex justify-end' : ''}>
                <div className={b.van === 'bezoeker' ? 'max-w-[85%] rounded-[12px] bg-[#3D8EFF] px-3 py-2 text-white' : 'max-w-[90%] rounded-[12px] border border-[#d6dde8] bg-white px-3 py-2'}>
                  {b.tekst}
                </div>
                {b.knoppen && !formulier && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button type="button" onClick={() => naarMens('formulier')} className="rounded-full border border-[#d6dde8] bg-white px-3 py-1.5 text-[13px] hover:border-[#3D8EFF]">
                      {t.gegevens}
                    </button>
                    <a href={TELEFOON.tel} onClick={() => naarMens('bellen')} className="inline-flex items-center gap-1 rounded-full border border-[#d6dde8] bg-white px-3 py-1.5 text-[13px] hover:border-[#3D8EFF]">
                      <Phone className="h-3.5 w-3.5" aria-hidden />
                      {t.bel}
                    </a>
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => pushDataLayerEvent('chat_naar_whatsapp')} className="rounded-full border border-[#d6dde8] bg-white px-3 py-1.5 text-[13px] hover:border-[#3D8EFF]">
                      {t.whatsapp}
                    </a>
                  </div>
                )}
                {i === 0 && berichten.length === 1 && !formulier && <div className="mt-2">{startKnoppen('chat')}</div>}
              </div>
            ))}
            {bezig && <div className="text-[13px] text-slate-500">{t.bezig}...</div>}
            {formulier && (
              <Gegevens
                taal={taal}
                gesprekId={gesprekId.current}
                terug={() => setFormulier(false)}
                gelukt={(melding) => {
                  setFormulier(false)
                  if (melding) setBerichten((b) => [...b, { van: 'bot', tekst: melding }])
                }}
              />
            )}
          </div>

          {!formulier && !gesloten && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                void stuur()
              }}
              className="flex items-center gap-2 border-t border-[#d6dde8] bg-white px-3 py-3"
            >
              <input
                value={invoer}
                onChange={(e) => setInvoer(e.target.value)}
                maxLength={500}
                placeholder={t.plaats}
                aria-label={t.plaats}
                className="min-w-0 flex-1 rounded-full border-2 border-[#9aa8bb] bg-white px-3 py-2 text-[16px] text-[#1f2933] placeholder:text-[#5b6675] sm:text-[14px] outline-none focus:border-[#3D8EFF]"
              />
              <button type="submit" disabled={bezig || !invoer.trim()} aria-label={t.stuur} className="rounded-full bg-[#3D8EFF] p-2.5 text-white disabled:bg-[#9cc3ff]">
                <Send className="h-4 w-4" aria-hidden />
              </button>
            </form>
          )}
          <p className="px-4 pb-2 pt-1 text-right text-[11px] text-slate-500">
            <a href={taal === 'en' ? '/en/privacy' : '/privacy'} className="underline">{t.privacy}</a>
          </p>
        </div>
      )}
    </>
  )
}

function Gegevens({ taal, gesprekId, terug, gelukt }: { taal: Taal; gesprekId: string; terug: () => void; gelukt: (melding: string) => void }) {
  const t = T[taal]
  const [naam, setNaam] = useState('')
  const [email, setEmail] = useState('')
  const [telefoon, setTelefoon] = useState('')
  const [bedrijf, setBedrijf] = useState('')
  const [honey, setHoney] = useState('')
  const [akkoord, setAkkoord] = useState(false)
  const [token, setToken] = useState('')
  const [bezig, setBezig] = useState(false)
  const [melding, setMelding] = useState('')
  const widgetId = useRef('')
  const widgetActief = useRef(false)
  const zetToken = useCallback((v: string) => setToken(v), [])
  const mislukt = useCallback(() => setToken(''), [])

  const verstuur = async () => {
    if (bezig) return
    setBezig(true)
    setMelding('')
    // Een event-ID voor de Hub en de pixel, zodat Meta de aanvraag een keer telt (W-126).
    const eventId = generateEventId()
    try {
      const res = await fetch(`${API}/gegevens`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        body: JSON.stringify({ gesprekId: gesprekId || undefined, naam, email, telefoon, bedrijf, toestemming: akkoord, turnstile: token, _honey: honey, taal, context: getLeadContext({ event_id: eventId, form_id: 'chat' }) }),
      })
      const j: Record<string, unknown> = await res.json().catch(() => ({}))
      if (res.ok && j.ok === true) {
        pushDataLayerEvent('chat_gegevens')
        void pushConversionEvent('generate_lead', email ? { email } : undefined, { event_id: eventId, form: 'chat', source: 'chat' }).catch(() => undefined)
        // Terug naar de chat, zodat de bezoeker verder kan vragen (bijvoorbeeld
        // de gegevens van een referentie, die de Hub pas na dit formulier geeft).
        gelukt(typeof j.melding === 'string' ? j.melding : '')
      } else {
        setMelding(typeof j.melding === 'string' ? j.melding : t.fout)
      }
    } catch {
      setMelding(t.fout)
    } finally {
      setBezig(false)
      // Een token is eenmalig: weg ermee voordat het widget een nieuwe maakt.
      setToken('')
      if (widgetId.current && window.turnstile) {
        try {
          window.turnstile.reset(widgetId.current)
        } catch {
          /* widget al weg: bij een volgende poging tekent hij opnieuw */
        }
      }
    }
  }

  const veld = 'w-full rounded-[12px] border border-[#d6dde8] bg-white px-3 py-2 text-[16px] sm:text-[14px] outline-none focus:border-[#3D8EFF]'
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        void verstuur()
      }}
      className="space-y-2 rounded-[12px] border border-[#d6dde8] bg-white p-3"
    >
      <input className={veld} value={naam} onChange={(e) => setNaam(e.target.value)} placeholder={t.naam} aria-label={t.naam} autoComplete="name" maxLength={120} required />
      <input className={veld} value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.email} aria-label={t.email} autoComplete="email" type="email" maxLength={200} />
      <input className={veld} value={telefoon} onChange={(e) => setTelefoon(e.target.value)} placeholder={t.telefoon} aria-label={t.telefoon} autoComplete="tel" type="tel" maxLength={40} />
      <input className={veld} value={bedrijf} onChange={(e) => setBedrijf(e.target.value)} placeholder={t.bedrijf} aria-label={t.bedrijf} autoComplete="organization" maxLength={160} />
      <input className="hidden" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} aria-hidden />
      <label className="flex items-start gap-2 text-[12px] text-slate-600">
        <input type="checkbox" checked={akkoord} onChange={(e) => setAkkoord(e.target.checked)} className="mt-0.5" />
        {t.toestemming}
      </label>
      {TURNSTILE_SITEKEY && <Turnstile onToken={zetToken} onMislukt={mislukt} widgetRef={widgetId} actiefRef={widgetActief} />}
      {melding && <p className="text-[12px] text-[#d23f57]">{melding}</p>}
      <div className="flex items-center justify-between">
        <button type="button" onClick={terug} className="text-[12px] text-slate-500 underline">{t.terug}</button>
        <button type="submit" disabled={bezig || !naam.trim() || (!email.trim() && !telefoon.trim()) || !akkoord} className="rounded-full bg-[#3D8EFF] px-4 py-2 text-[13px] font-medium text-white disabled:opacity-40">
          {t.verstuur}
        </button>
      </div>
    </form>
  )
}
