'use client'

import { useEffect, useRef, useState } from 'react'
import { KLANTEN, Logo, type Klant } from '@/components/KlantLogos'

/**
 * Vier klantlogo's in beeld, waarvan er steeds twee wisselen, zodat alle klanten
 * langskomen (W-1076, Koen 26 dec 2026: "Kan dat een beetje wisselen? Op een
 * leuke manier", "Niet allemaal tegelijk", "Steeds 2 ofzo"). De twee blokken van ons logo schuiven over het vak, de
 * bovenste van links en de onderste van rechts, en laten de volgende klant
 * achter.
 *
 * Rust blijft de eis: twee vakken tegelijk, met een pauze ertussen, en alleen als
 * de rij in beeld is. Staat beweging uit (pauzeknop of systeeminstelling), dan
 * blijven de eerste vier staan. De hele lijst staat er als tekst voor
 * schermlezers.
 */

const VAKKEN = 4
const PAUZE = 3000
const VEEG = 1100 // gelijk aan de duur van klant-veeg in app/globals.css
// Op telefoon de ene diagonaal en dan de andere, op computer buiten en binnen.
const PAREN = [
  [0, 3],
  [1, 2],
]

// De bekendste vier eerst, de rest daarna.
const EERST = ['Hans Schepers Stoffering', 'Sterker Witgoed', 'Tonissteiner', 'Ecomy Energie', 'Aqua Hersteldienst']
const plaats = (naam: string) => (EERST.includes(naam) ? EERST.indexOf(naam) : EERST.length)
const RIJ = [...KLANTEN].sort((a, b) => plaats(a.naam) - plaats(b.naam))

async function laadt(k: Klant) {
  const beeld = new Image()
  beeld.src = k.src
  try {
    await beeld.decode()
    return true
  } catch {
    return false
  }
}

export default function KlantWissel() {
  const rijRef = useRef<HTMLDivElement>(null)
  const [vakken, setVakken] = useState(() => RIJ.slice(0, VAKKEN))
  const [veegt, setVeegt] = useState<number[]>([])

  useEffect(() => {
    const el = rijRef.current
    if (!el) return
    const minder = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wacht = RIJ.slice(VAKKEN)
    const staat = RIJ.slice(0, VAKKEN)
    let beurt = 0
    let inBeeld = false
    let gestopt = false
    let timer: ReturnType<typeof setTimeout> | undefined

    const plan = (na: number, wat: () => void) => {
      timer = setTimeout(wat, na)
    }
    const mag = () => inBeeld && !document.hidden && !minder.matches && document.documentElement.dataset.beweging !== 'uit'

    const wissel = async () => {
      if (!mag()) return plan(PAUZE, wissel)
      const paar = PAREN[beurt % PAREN.length]
      const nieuw = wacht.slice(0, paar.length)
      // Eerst laden, dan pas vegen: anders laat de veeg een leeg vak achter.
      const geladen = await Promise.all(nieuw.map(laadt))
      if (gestopt) return
      // Tijdens het laden kan beweging zijn uitgezet of de rij uit beeld zijn.
      if (!mag()) return plan(PAUZE, wissel)
      if (geladen.includes(false)) {
        // Wat niet laadt sluit achteraan, de volgende ronde proberen we verder.
        nieuw.forEach((k, i) => {
          if (!geladen[i]) wacht.push(...wacht.splice(wacht.indexOf(k), 1))
        })
        return plan(PAUZE, wissel)
      }
      beurt++
      wacht.splice(0, paar.length)
      setVeegt(paar)
      plan(VEEG / 2, () => {
        paar.forEach((vak, i) => {
          wacht.push(staat[vak])
          staat[vak] = nieuw[i]
        })
        setVakken([...staat])
        plan(VEEG / 2, () => {
          setVeegt([])
          plan(PAUZE, wissel)
        })
      })
    }

    const io = new IntersectionObserver(([e]) => {
      inBeeld = e.isIntersecting
    }, { threshold: 0.4 })
    io.observe(el)
    plan(PAUZE, wissel)
    return () => {
      gestopt = true
      clearTimeout(timer)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <ul className="sr-only" aria-label="Bedrijven waarvoor we werken">
        {RIJ.map((k) => (
          <li key={k.src}>{k.naam}</li>
        ))}
      </ul>
      <div ref={rijRef} aria-hidden="true" className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-x-10">
        {vakken.map((k, i) => (
          <div key={i} className="relative flex h-[76px] items-center justify-center overflow-hidden">
            <Logo key={k.src} {...k} />
            {veegt.includes(i) && (
              <>
                <span className="klant-veeg absolute left-0 top-0 h-1/2 w-full rounded-[10px] bg-accent" />
                <span className="klant-veeg klant-veeg-terug absolute bottom-0 left-0 h-1/2 w-full rounded-[10px] bg-accent" />
              </>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
