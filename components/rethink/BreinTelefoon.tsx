'use client'

import { useEffect, useRef, useState } from 'react'
import BewegingKnop, { useBeweging } from './BewegingKnop'
import { ZIJ, breinNaastTekst } from './HeroUniversum'
import StevinUniversum from './StevinUniversum'

/**
 * Het brein van de homepage met Telefonie opgelicht, bij de tekst over
 * telefoontjes per campagne (Koen, 30 dec 2026). Het brein is hier beeld: niet
 * te bedienen en verborgen voor schermlezers, zoals in RouteReis. Het laadt pas
 * als het blok in de buurt komt, zodat het formulier bovenaan er niet op wacht.
 */
const KOLOM = 500

export default function BreinTelefoon() {
  const vlakRef = useRef<HTMLDivElement>(null)
  const [vlak, setVlak] = useState<{ w: number; h: number; naast: boolean } | null>(null)
  const [dichtbij, setDichtbij] = useState(false)
  const { bewegingUit, wisselBeweging } = useBeweging()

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
  const plek = vlak && naast ? breinNaastTekst(vlak.w, vlak.h, rand) : null

  return (
    <section className="relative overflow-hidden bg-primary text-white" aria-labelledby="telefoon">
      <div className="relative z-[1] mx-auto max-w-[1200px] px-6 pt-28 zij:flex zij:min-h-[min(100svh,900px)] zij:items-center zij:py-28">
        <div className="max-w-[500px] tablet:max-w-[620px]">
          <h2 id="telefoon" className="m-0 kop text-white" style={{ fontSize: 'clamp(min(36px, 9.8vw), 4.6vw, 68px)' }}>
            Ook als iemand belt. <span className="kop-rust mt-3 block">Dan zoeken we uit via welke campagne.</span>
          </h2>
          <p className="m-0 mt-8 max-w-[440px] text-[18px] leading-[1.55] text-white/80">
            Klikt iemand op je advertentie en belt hij daarna, dan zetten we de campagne bij dat telefoontje. Weten we het niet zeker, dan
            staat dat erbij. Hiervoor moeten we je telefooncentrale kunnen koppelen.
          </p>
        </div>
      </div>
      <div ref={vlakRef} className="relative h-[min(60svh,480px)] zij:absolute zij:inset-0 zij:h-auto">
        <div inert aria-hidden="true" className="absolute inset-0">
          {vlak && dichtbij && (
            <StevinUniversum
              key={naast ? 'naast' : 'onder'}
              focus="telefonie"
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
    </section>
  )
}
