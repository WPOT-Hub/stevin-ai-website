import type { ComponentProps, ReactNode } from 'react'
import { Link } from '@/i18n/navigation'

/**
 * De knop van stevin.ai: tekst, pijl en blauwe streep, zonder vlak. Koen koos
 * deze vorm op 25 dec 2026 voor de kop (W-1063) en trok hem dezelfde dag door
 * naar de rest van de site (W-1068).
 *
 * Voor elke link die iemand verder helpt. Verzendknoppen van formulieren, de
 * cookiebanner en de knoppen in de chat houden hun vlak: daar rond je iets af
 * en moet zichtbaar zijn dat de knop uit staat of bezig is.
 *
 * Opmaak en pijl staan in app/globals.css (.pijlknop), niet per knop in de
 * HTML: de homepage zit tegen de grens van 230 KB (scripts/check-snelheid.ts).
 */

export type PijlKnopProps = Omit<ComponentProps<'a'>, 'href' | 'children'> & {
  href: string
  children: ReactNode
  /** Witte tekst, voor een donkere achtergrond. */
  donker?: boolean
  /** `kop` is de kleine maat voor de vaste kop van de site. */
  maat?: 'kop' | 'pagina'
}

export default function PijlKnop({ href, children, donker = false, maat = 'pagina', className = '', ...rest }: PijlKnopProps) {
  const props = {
    ...rest,
    href,
    className: `pijlknop${maat === 'kop' ? ' pijlknop-kop' : ''}${donker ? ' text-white' : ' text-primary'}${className ? ` ${className}` : ''}`,
  }
  const inhoud = <span>{children}</span>

  // Een anker op dezelfde pagina of een volledig adres hoeft niet door de router.
  return /^(#|https?:)/.test(href) ? <a {...props}>{inhoud}</a> : <Link {...props}>{inhoud}</Link>
}
