'use client'

import { useEffect, useRef, useState } from 'react'
import BewegingKnop, { useBeweging } from './BewegingKnop'
import { ZIJ, breinNaastTekst } from './HeroUniversum'
import type { BronId } from './netwerk'
import StevinUniversum from './StevinUniversum'

/**
 * Van klik tot klant in vier stappen, met het brein van de homepage ernaast
 * (Koen, 30 dec 2026: "de funnel een beetje meenemen", "belt, klant etc"). De
 * bron van de stap licht op. De stappen lopen vanzelf door tot je er een kiest
 * of de beweging uitzet. Alle tekst staat er altijd, dus er verschuift niets.
 * Het brein zelf is beeld: niet te bedienen en verborgen voor schermlezers. Het
 * laadt pas als het blok in de buurt komt, zodat het formulier er niet op wacht.
 */
const STAPPEN: { bron: BronId; kop: string; tekst: string }[] = [
  { bron: 'google_ads', kop: 'Klikt', tekst: 'Iemand klikt op je advertentie.' },
  {
    bron: 'telefonie',
    kop: 'Belt of vraagt aan',
    tekst: 'We zoeken uit via welke campagne. Weten we het niet zeker, dan staat dat erbij.',
  },
  { bron: 'offertes', kop: 'Krijgt een offerte', tekst: 'Je ziet welke aanvragen een offerte werden.' },
  { bron: 'verkoop', kop: 'Wordt klant', tekst: 'Je ziet welke campagne die klant opleverde. Daar sturen we op.' },
]

const KOLOM = 500

export default function BreinFunnel() {
  const vlakRef = useRef<HTMLDivElement>(null)
  const [vlak, setVlak] = useState<{ w: number; h: number; naast: boolean } | null>(null)
  const [dichtbij, setDichtbij] = useState(false)
  const { bewegingUit, wisselBeweging } = useBeweging()
  const [stap, setStap] = useState(0)
  const [gekozen, setGekozen] = useState(false)

  useEffect(() => {
    if (!dichtbij || gekozen || bewegingUit) return
    const t = window.setInterval(() => setStap((n) => (n + 1) % STAPPEN.length), 4000)
    return () => window.clearInterval(t)
  }, [dichtbij, gekozen, bewegingUit])

  useEffect(() => {
    const el = vlakRef.current
    if (!el) return
    const mq = window.matchMedia(ZIJ)
    const meet = () => setVlak({ w: el.clientWidth, h: el.clientHeight, naast: mq.matches })
    meet()
    const ro = new ResizeObserver(meet)
    ro.observe(el)
    mq.addEventListener('change', meet)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setDichtbij(true)
        io.disconnect()
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
      mq.removeEventListener('change', meet)
    }
  }, [])

  const naast = vlak?.naast ?? false
  const rand = vlak ? Math.max(0, (vlak.w - 1152) / 2) + KOLOM + 24 : 0
  const plek = vlak && naast ? breinNaastTekst(vlak.w, vlak.h, rand + 70) : null

  return (
    <section className="relative overflow-hidden bg-primary text-white" aria-labelledby="funnel">
      <div className="mx-auto flex max-w-[1200px] flex-col px-6 py-28 zij:min-h-[min(100svh,900px)] zij:justify-center">
        <div className="relative z-[1] max-w-[500px] tablet:max-w-[620px]">
          <h2 id="funnel" className="m-0 kop text-white" style={{ fontSize: 'clamp(min(36px, 9.8vw), 4.6vw, 68px)' }}>
            Van klik tot klant. <span className="kop-rust mt-3 block">Ook als iemand belt.</span>
          </h2>
        </div>
      <div ref={vlakRef} className="relative -mx-6 h-[min(56svh,440px)] zij:absolute zij:inset-0 zij:mx-0 zij:h-auto">
        <div inert aria-hidden="true" className="absolute inset-0">
          {vlak && dichtbij && (
            <StevinUniversum
              key={naast ? 'naast' : 'onder'}
              focus={STAPPEN[stap].bron}
              middenX={plek?.middenX ?? 0.5}
              middenY={0.5}
              schaal={plek?.schaal ?? 1}
              vrijLinks={naast ? rand : 0}
              zonderKaart
            />
          )}
        </div>
        <BewegingKnop uit={bewegingUit} onWissel={wisselBeweging} plek="bottom-3 left-4 z-[2] grid zij:bottom-auto zij:left-auto zij:right-[29px] zij:top-1/2" />
      </div>
        <div className="relative z-[1] max-w-[460px] tablet:max-w-[620px] zij:max-w-[460px]">
          <ol className="m-0 list-none p-0 zij:mt-10">
            {STAPPEN.map((s, i) => (
              <li key={s.bron} className="border-t border-white/20">
                <button
                  type="button"
                  aria-current={stap === i ? 'step' : undefined}
                  onClick={() => {
                    setStap(i)
                    setGekozen(true)
                  }}
                  className={`block w-full py-4 text-left transition-colors duration-500 ${stap === i ? 'text-white' : 'text-white/60 hover:text-white'}`}
                >
                  <span className="block font-display text-[20px] font-bold leading-snug">{s.kop}</span>
                  <span className="mt-1 block text-pretty text-[16px] leading-[1.5]">{s.tekst}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="m-0 mt-4 max-w-[460px] text-[14.5px] leading-[1.5] text-white/60">
            Hiervoor koppelen we je telefooncentrale en je CRM, als die te koppelen zijn.
          </p>
        </div>
      </div>
    </section>
  )
}
