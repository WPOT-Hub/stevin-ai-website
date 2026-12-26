'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import PijlKnop from '@/components/PijlKnop'
import BewegingKnop, { useBeweging } from './BewegingKnop'
import { ZIJ, breinNaastTekst } from './HeroUniversum'
import StevinUniversum from './StevinUniversum'
import type { BronId } from './netwerk'

/**
 * De route (W-1076, Koen 26 dec 2026): je volgt een aanvraag door het bedrijf.
 * Het brein staat vast en licht per halte de bron op waar de aanvraag dan is.
 *
 * Gewoon scrollen, er wordt niets overgenomen of vastgehouden. De server tekent
 * alle haltes met tekst; zonder JavaScript staat alles er en ontbreekt alleen
 * het brein. Het brein is hier beeld bij de tekst: niet te bedienen en
 * verborgen voor schermlezers.
 *
 * Naast elkaar (variant zij): tekst links, brein over het hele scherm erachter.
 * Onder elkaar: het brein plakt bovenin, de tekst schuift eronderdoor.
 */

export type Halte = {
  bron: BronId | 'brein'
  /** Een \n dwingt een nieuwe regel af. */
  kop: string
  tekst: string
  knop?: { href: string; label: string; cta: string }
}

// Breedte van de tekstkolom naast het brein, gelijk aan max-w hieronder.
const KOLOM = 500

export default function RouteReis({ begin, haltes }: { begin: ReactNode; haltes: Halte[] }) {
  const [huidig, setHuidig] = useState(-1)
  const halteRefs = useRef<(HTMLElement | null)[]>([])
  const vlakRef = useRef<HTMLDivElement>(null)
  const [vlak, setVlak] = useState<{ w: number; h: number; naast: boolean } | null>(null)
  const { bewegingUit, wisselBeweging } = useBeweging()

  // Maat van het breinvlak en welke opbouw er staat. Pas daarna komt het brein;
  // het vlak heeft een vaste maat, dus er verschuift niets.
  useEffect(() => {
    const el = vlakRef.current
    if (!el) return
    const mq = window.matchMedia(ZIJ)
    const meet = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      setVlak((v) => (v && v.w === w && v.h === h && v.naast === mq.matches ? v : { w, h, naast: mq.matches }))
    }
    meet()
    const ro = new ResizeObserver(meet)
    ro.observe(el)
    mq.addEventListener('change', meet)
    return () => {
      ro.disconnect()
      mq.removeEventListener('change', meet)
    }
  }, [])

  // De laatste halte waarvan de bovenkant voorbij de leeslijn is.
  const naast = vlak?.naast ?? false
  useEffect(() => {
    let raf = 0
    const meet = () => {
      raf = 0
      const lijn = window.innerHeight * (naast ? 0.55 : 0.78)
      let n = -1
      halteRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < lijn) n = i
      })
      setHuidig(n)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(meet)
    }
    meet()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [naast])

  const rand = vlak ? Math.max(0, (vlak.w - 1200) / 2) + 24 + KOLOM + 24 : 0
  const plek = vlak && naast ? breinNaastTekst(vlak.w, vlak.h, rand) : null
  const focus = huidig >= 0 ? haltes[huidig].bron : null

  return (
    <section className="route-reis relative -mt-[72px] bg-primary text-white">
      <div
        ref={vlakRef}
        className="sticky top-0 z-[2] h-[54svh] overflow-hidden bg-[linear-gradient(var(--color-primary)_96%,transparent)] zij:z-0 zij:h-[100svh] zij:bg-none"
      >
        <div inert aria-hidden="true" className="absolute inset-0">
          {vlak && (
            <StevinUniversum
              key={naast ? 'naast' : 'onder'}
              focus={focus}
              middenX={plek?.middenX ?? 0.5}
              middenY={naast ? 0.5 : 0.54}
              schaal={plek?.schaal ?? 1}
              vrijBoven={80}
              vrijLinks={naast ? rand : 0}
              zonderKaart
            />
          )}
        </div>
        {/* Waar je bent: de logoblokken, een per halte. */}
        <ol
          aria-hidden="true"
          className="absolute bottom-3.5 left-1/2 m-0 flex -translate-x-1/2 list-none gap-[7px] p-0 zij:bottom-auto zij:left-auto zij:right-7 zij:top-1/2 zij:-translate-y-1/2 zij:translate-x-0 zij:flex-col zij:gap-2.5"
        >
          {haltes.map((h, i) => (
            <li
              key={h.bron}
              className={`h-[11px] w-6 rounded-[4px] transition-colors duration-300 zij:h-3.5 zij:w-[30px] zij:even:translate-x-1.5 ${
                i <= huidig ? 'bg-accent' : 'bg-white/20'
              }`}
            />
          ))}
        </ol>
        <BewegingKnop uit={bewegingUit} onWissel={wisselBeweging} plek="bottom-1 right-2 grid zij:bottom-auto zij:right-[29px] zij:top-[calc(50%+116px)]" />
      </div>

      <div className="pointer-events-none relative mx-auto max-w-[1200px] px-6 zij:-mt-[100svh] [&_a]:pointer-events-auto">
        <div className="max-w-[500px] pb-12 pt-2 tablet:max-w-[620px] zij:flex zij:min-h-[100svh] zij:flex-col zij:items-start zij:justify-center zij:pb-0 zij:pt-[72px]">
          {begin}
        </div>
        {haltes.map((h, i) => (
          <article
            key={h.bron}
            ref={(el) => {
              halteRefs.current[i] = el
            }}
            className="flex min-h-[62svh] items-start pt-5 zij:min-h-[92svh] zij:items-center zij:pt-0"
          >
            <div
              className={`max-w-[500px] transition-opacity duration-500 tablet:max-w-[620px] ${
                huidig >= 0 && huidig !== i ? 'zij:opacity-30' : ''
              }`}
            >
              <h2 className="m-0 whitespace-pre-line kop text-white" style={{ fontSize: 'clamp(min(34px, 9.6vw), 4.6vw, 68px)' }}>
                {h.kop}
              </h2>
              <p className="m-0 mt-4 max-w-[440px] text-[18px] leading-[1.55] text-white/80 tablet:max-w-[560px] zij:mt-6 zij:text-[20px]">{h.tekst}</p>
              {h.knop && (
                <PijlKnop href={h.knop.href} data-cta={h.knop.cta} donker className="mt-5">
                  {h.knop.label}
                </PijlKnop>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
