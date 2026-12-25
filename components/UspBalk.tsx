'use client'

import { useLocale } from 'next-intl'
import { Check } from 'lucide-react'

// Vier dingen die elke bezoeker moet zien (Koen, 2 dec 2026, "ja top"): garantie,
// opzegtermijn (de eerste drie maanden vast, daarna per maand, gelijk aan de
// standaardofferte, Koen 14 dec 2026), 20+ jaar ervaring en persoonlijk contact.
// Meervoud "marketeers" of "developers" staat er niet: het aantal is niet
// onderbouwd. De overige punten staan op /platform.
// Dunne topbar boven de header (Koen: "helemaal bovenin, breekt zo mijn flow"): vast
// bovenaan, de header en de pagina schuiven 32px op (globals.css, :has).
const USPS = [
  '100% tevredenheidsgarantie',
  'Na 3 maanden per maand opzegbaar',
  '20+ jaar marketingervaring',
  'Direct contact met je specialist, geen accountmanager',
]

export default function UspBalk() {
  const locale = useLocale()
  if (locale !== 'nl') return null
  return (
    <div className="usp-balk fixed left-0 right-0 top-0 z-[60] bg-[#0A1628]" style={{ height: 32 }}>
      {/* Op mobiel een punt tegelijk, rustig wisselend; vanaf lg alle vier naast elkaar. */}
      <ul className="usp-lijst relative m-0 mx-auto flex h-full list-none items-center justify-center p-0 lg:gap-x-6 xl:gap-x-10">
        {USPS.map((u, i) => (
          <li
            key={u}
            className="usp-punt flex items-center gap-2 whitespace-nowrap text-[12px] font-medium text-white/85 max-lg:absolute max-lg:inset-x-0 max-lg:justify-center"
            style={{ ['--usp-i' as string]: i }}
          >
            <Check size={13} strokeWidth={3} className="text-accent" aria-hidden />
            {u}
          </li>
        ))}
      </ul>
    </div>
  )
}
