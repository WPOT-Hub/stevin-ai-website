'use client'

import { useEffect, useRef, useState } from 'react'
import BewegingKnop, { useBeweging } from './BewegingKnop'
import PijlKnop from '@/components/PijlKnop'
import { ZIJ, breinNaastTekst } from './HeroUniversum'
import type { BronId } from './netwerk'
import StevinUniversum from './StevinUniversum'

/**
 * De kop van /google-ads-uitbesteden: van klik tot klant in vier stappen, met
 * het brein van de homepage ernaast. Koen, 30 dec 2026: "moet dat niet gewoon
 * onze header zijn als we adverteren". Zijn eerdere vraag om de stappen:
 * (Koen, 30 dec 2026: "de funnel een beetje meenemen", "belt, klant etc"). De
 * bron van de stap licht op. De stappen lopen vanzelf door tot je er een kiest
 * of de beweging uitzet. Alle tekst staat er altijd, dus er verschuift niets.
 * Het brein zelf is beeld: niet te bedienen en verborgen voor schermlezers.
 */
const STAPPEN: { bron: BronId; kop: string; tekst: string }[] = [
  { bron: 'google_ads', kop: 'Klikt', tekst: 'Iemand klikt op je advertentie.' },
  {
    bron: 'telefonie',
    kop: 'Belt of vraagt aan',
    tekst: 'We zoeken uit via welke campagne. Weten we het niet zeker, dan staat dat erbij.',
  },
  { bron: 'offertes', kop: 'Krijgt een offerte', tekst: 'Kunnen we je offertes aan aanvragen koppelen, dan zie je welke aanvragen een offerte opleverden.' },
  { bron: 'verkoop', kop: 'Wordt klant', tekst: 'Weten we via welke campagne, dan zie je dat. Daar sturen we op.' },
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
    const rustig = window.matchMedia('(prefers-reduced-motion: reduce)')
    const t = window.setInterval(() => {
      if (!rustig.matches) setStap((n) => (n + 1) % STAPPEN.length)
    }, 4000)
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
      <div className="relative">
        <div className="mx-auto flex max-w-[1200px] flex-col px-6 pb-8 pt-4 zij:min-h-[min(calc(100svh-150px),760px)] zij:justify-center zij:py-8">
          <div className="relative z-[1] max-w-[500px] tablet:max-w-[620px] zij:max-w-[500px]">
            <h1 id="funnel" className="m-0 kop text-white" style={{ fontSize: 'clamp(min(38px, 10.4vw), 4.4vw, 64px)' }}>
              Google Ads uitbesteden. <span className="kop-rust">Van klik tot klant.</span>
            </h1>
            <p className="m-0 mt-5 max-w-[440px] text-[18px] leading-[1.5] text-white/80">
              We onderzoeken welke aanvragen klanten opleveren. Ook telefoontjes, als we die kunnen koppelen.
            </p>
            <div className="mt-7">
              <PijlKnop href="#aanvraag" data-cta="google_ads_kop" donker>
                Plan nu een afspraak
              </PijlKnop>
            </div>
          </div>

          <div ref={vlakRef} className="relative -mx-6 h-[min(52svh,400px)] zij:absolute zij:inset-0 zij:mx-0 zij:h-auto">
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

          <div className="relative z-[1] zij:mt-10 zij:max-w-[500px]">
            <ol className="m-0 grid list-none grid-cols-2 gap-x-5 p-0">
              {STAPPEN.map((s, i) => (
                <li key={s.bron} className={`border-t-2 transition-colors duration-500 ${stap === i ? 'border-accent' : 'border-white/20'}`}>
                  <button
                    type="button"
                    aria-current={stap === i ? 'step' : undefined}
                    onClick={() => {
                      setStap(i)
                      setGekozen(true)
                    }}
                    className={`block w-full py-3 text-left font-display text-[17px] font-bold leading-snug transition-colors duration-500 sm:text-[19px] ${stap === i ? 'text-white' : 'text-white/60 hover:text-white'}`}
                  >
                    {s.kop}
                  </button>
                </li>
              ))}
            </ol>
            {/* Alle vier in hetzelfde vak: de hoogte is die van de langste, dus er verschuift niets. */}
            <div className="mt-1 grid">
              {STAPPEN.map((s, i) => (
                <p
                  key={s.bron}
                  aria-hidden={stap !== i}
                  className={`m-0 text-pretty text-[16px] leading-[1.5] text-white/80 transition-opacity duration-500 [grid-area:1/1] ${stap === i ? '' : 'opacity-0'}`}
                >
                  {s.tekst}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-[1] mx-auto max-w-[1200px] px-6 pb-10">
        <ul className="m-0 grid list-none gap-x-10 p-0 zij:grid-cols-3">
          {['24/7 campagnebewaking', '100% tevredenheidsgarantie', 'Je account op jouw naam'].map((t) => (
            <li key={t} className="border-t border-white/20 py-4 font-display text-[17px] font-medium sm:text-[19px]">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
