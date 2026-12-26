'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'

/**
 * Pauzeknop voor alle beweging die vanzelf loopt (WCAG 2.2.2): het brein, de
 * logoband en de watermerken. CSS en de lus van het brein lezen het attribuut
 * op html. Een klein icoon in een hoek van het breinvlak, geen tekstknop.
 */

const BEWEGING_SLEUTEL = 'stevin_beweging'
function zetBewegingAttribuut(uit: boolean) {
  if (uit) document.documentElement.dataset.beweging = 'uit'
  else delete document.documentElement.dataset.beweging
}

export function useBeweging() {
  const [bewegingUit, setBewegingUit] = useState(false)
  useEffect(() => {
    try {
      if (window.localStorage.getItem(BEWEGING_SLEUTEL) === 'uit') {
        zetBewegingAttribuut(true)
        setBewegingUit(true)
      }
    } catch {
      /* opslag geblokkeerd: dan staat beweging gewoon aan */
    }
  }, [])
  const wisselBeweging = () => {
    const uit = !bewegingUit
    setBewegingUit(uit)
    zetBewegingAttribuut(uit)
    try {
      window.localStorage.setItem(BEWEGING_SLEUTEL, uit ? 'uit' : 'aan')
    } catch {
      /* opslag geblokkeerd: de keuze geldt dan alleen voor deze pagina */
    }
  }
  return { bewegingUit, wisselBeweging }
}

export default function BewegingKnop({ uit, onWissel, plek }: { uit: boolean; onWissel: () => void; plek: string }) {
  return (
    <button
      type="button"
      onClick={onWissel}
      aria-label={uit ? 'Beweging aan' : 'Beweging uit'}
      title={uit ? 'Beweging aan' : 'Beweging uit'}
      className={`pointer-events-auto absolute h-8 w-8 place-items-center rounded-full text-white/50 transition-colors hover:bg-white/10 hover:text-white focus-visible:text-white ${plek}`}
    >
      {uit ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
    </button>
  )
}
