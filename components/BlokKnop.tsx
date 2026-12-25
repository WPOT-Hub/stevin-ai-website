import type { ComponentProps } from 'react'
import { Link } from '@/i18n/navigation'

/**
 * De knop van Stevin.AI: de twee blokken uit het logo (Koen, 25 dec 2026: de
 * oude knop was "te simpel"). Links de tekst, rechts de pijl, en het tweede
 * blok staat lager, zoals in het logo. Bij aanwijzen of aantikken schuiven de
 * twee blokken naar een lijn: samen, kennismaken.
 *
 * Volgens de huisstijlgids: een kleur, geen gloed, schaduw of verloop, pijl
 * recht naar rechts met een open punt. De maten staan in app/globals.css
 * (.blokknop), zodat de knop op elke plek dezelfde verhouding houdt.
 */
type Props = Omit<ComponentProps<typeof Link>, 'children'> & {
  children: string
  maat?: 'klein' | 'groot'
}

export default function BlokKnop({ children, maat = 'groot', className = '', ...rest }: Props) {
  return (
    <Link {...rest} className={`blokknop ${maat === 'klein' ? 'blokknop-klein' : ''} ${className}`}>
      <span className="blokknop-tekst">{children}</span>
      <span className="blokknop-pijl" aria-hidden="true">
        <svg viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M0 6h14M9 1l5 5-5 5" />
        </svg>
      </span>
    </Link>
  )
}
