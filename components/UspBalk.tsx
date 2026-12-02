'use client'

import { useLocale } from 'next-intl'
import { Check } from 'lucide-react'

// Vier dingen die elke bezoeker moet zien (Koen, 2 dec 2026, "ja top"): garantie,
// maandelijks opzegbaar (Koens voorstelmail aan Valens: "elke maand stoppen"; let
// op, /tarieven noemt ook jaarbetaling), 20+ jaar ervaring en persoonlijk contact.
// Meervoud "marketeers" of "developers" staat er niet: het aantal is niet
// onderbouwd. De overige punten staan op /platform.
// relative z-10: de hero schuift met -mt-[72px] onder de header en zou de balk afdekken.
const USPS = [
  '100% tevredenheidsgarantie',
  'Maandelijks opzegbaar',
  '20+ jaar marketingervaring',
  'Direct contact met je specialist, geen accountmanager',
]

function Rij({ verborgen = false }: { verborgen?: boolean }) {
  return (
    <ul className="m-0 flex shrink-0 list-none items-center gap-x-10 p-0 pr-10" aria-hidden={verborgen || undefined}>
      {USPS.map((u) => (
        <li key={u} className="flex items-center gap-2 whitespace-nowrap text-[13px] font-medium text-primary">
          <Check size={14} strokeWidth={3} className="text-accent" aria-hidden />
          {u}
        </li>
      ))}
    </ul>
  )
}

export default function UspBalk() {
  const locale = useLocale()
  if (locale !== 'nl') return null
  return (
    <div className="usp-balk relative z-10 overflow-hidden border-b border-[#D6DDE8] bg-[#F3F7FF]" style={{ height: 40 }}>
      <div className="usp-spoor mx-auto flex h-full w-max items-center lg:w-full lg:justify-center">
        <Rij />
        <span className="lg:hidden"><Rij verborgen /></span>
      </div>
    </div>
  )
}
