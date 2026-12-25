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
  const kop = maat === 'kop'
  const klasse = `group inline-flex items-center font-display font-bold transition-colors duration-500 ${
    kop ? 'h-11 flex-none whitespace-nowrap text-[14px] leading-none' : 'min-h-12 text-left text-[18px] leading-[1.25]'
  } ${donker ? 'text-white' : 'text-primary'} ${className}`
  const inhoud = (
    <span className={`inline-flex items-center border-b-2 border-accent ${kop ? 'h-[30px] gap-2.5' : 'gap-3.5 pb-2 pt-1'}`}>
      {children}
      <svg
        className={`flex-none text-accent transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none ${
          kop ? 'h-3 w-4 max-[359px]:hidden' : 'h-[15px] w-5'
        }`}
        viewBox="0 0 16 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M0 6h14M9 1l5 5-5 5" />
      </svg>
    </span>
  )

  // Een anker op dezelfde pagina of een volledig adres hoeft niet door de router.
  if (/^(#|https?:)/.test(href)) {
    return (
      <a {...rest} href={href} className={klasse}>
        {inhoud}
      </a>
    )
  }
  return (
    <Link {...rest} href={href} className={klasse}>
      {inhoud}
    </Link>
  )
}
