import type { CSSProperties } from 'react'

/**
 * De Stevin-advertentie voor de pagina over dynamische ads. Een ontwerp, vier
 * vormen: staand (buitenreclame), feed (4:5), blok (300x250) en breed (970x250).
 * Alles schaalt met de breedte van de advertentie zelf (container query, cqw),
 * zodat dezelfde advertentie in elk mockup scherp en in de juiste verhouding staat.
 *
 * Huisstijlgids 9 dec 2026: navy achtergrond, kop in wit, hoofdletters in de
 * dikste Inter, het logo-element (twee blokken) groot en half uit beeld in
 * blauw, het label onderaan in blauw. Geen kortingscode, geen bedrag, geen
 * eigen vakjes. De knop is de knop van de site.
 *
 * De kop verschilt per plek, en dat is het punt van de pagina: op straat heb je
 * twee seconden, in de feed een scroll, op een nieuwssite een leesmoment.
 */

export type AdVorm = 'staand' | 'feed' | 'blok' | 'breed'

const VERHOUDING: Record<AdVorm, string> = {
  staand: '408 / 660',
  feed: '4 / 5',
  blok: '300 / 250',
  breed: '970 / 250',
}

export const ADTEKST: Record<AdVorm, { kop: string; sub?: string; cta?: string }> = {
  staand: { kop: 'Het laatste bureau dat je inschakelt.' },
  feed: { kop: 'Wat leverde je marketing op?', sub: 'Wij meten tot opdracht en omzet, niet tot klik.' },
  blok: { kop: 'Marketing die je kunt narekenen.', cta: 'Plan een kennismaking' },
  breed: { kop: 'Marketing die je kunt narekenen.', cta: 'Plan een kennismaking' },
}

// Eenmaal per vorm: maat van de kop, ruimte rondom en plek van het element, alles in cqw.
const MAAT: Record<
  AdVorm,
  { pad: number; kop: number; sub: number; knop: number; pin: number; icoon: CSSProperties }
> = {
  staand: { pad: 9, kop: 12, sub: 0, knop: 0, pin: 3.4, icoon: { width: '110cqw', right: '-48cqw', bottom: '-34cqw' } },
  feed: { pad: 8, kop: 10, sub: 4.6, knop: 0, pin: 3.2, icoon: { width: '84cqw', right: '-30cqw', bottom: '-26cqw' } },
  blok: { pad: 7, kop: 8.4, sub: 0, knop: 3.4, pin: 0, icoon: { width: '52cqw', right: '-15cqw', bottom: '-14cqw' } },
  breed: { pad: 3.2, kop: 4.6, sub: 0, knop: 1.9, pin: 0, icoon: { width: '30cqw', right: '-4cqw', bottom: '-6cqw' } },
}

function Element({ stijl }: { stijl: CSSProperties }) {
  return (
    <svg
      viewBox="6 7 36 34"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ position: 'absolute', ...stijl }}
    >
      <rect x="6" y="7" width="30" height="14" rx="4" fill="#3D8EFF" />
      <rect x="12" y="27" width="30" height="14" rx="4" fill="#3D8EFF" />
    </svg>
  )
}

export default function StevinAd({ vorm }: { vorm: AdVorm }) {
  const t = ADTEKST[vorm]
  const m = MAAT[vorm]
  const breed = vorm === 'breed'
  return (
    <div
      className="relative w-full select-none overflow-hidden bg-primary text-white"
      style={{ containerType: 'inline-size', aspectRatio: VERHOUDING[vorm] }}
      role="img"
      aria-label={`Advertentie Stevin.AI: ${t.kop}`}
    >
      <Element stijl={m.icoon} />
      <div
        className="absolute"
        style={{ left: `${m.pad}cqw`, top: `${m.pad}cqw`, right: `${m.pad}cqw`, bottom: `${m.pad}cqw` }}
      >
        <p
          className="m-0 font-display font-extrabold uppercase text-white"
          style={{
            fontSize: `${m.kop}cqw`,
            lineHeight: 0.92,
            letterSpacing: '-0.03em', wordSpacing: '0.08em',
            maxWidth: breed ? '56cqw' : undefined,
            textWrap: 'balance',
          }}
        >
          {t.kop}
        </p>
        {t.sub ? (
          <p
            className="m-0 font-display font-medium text-white"
            style={{ fontSize: `${m.sub}cqw`, lineHeight: 1.35, marginTop: '5cqw', maxWidth: '62cqw' }}
          >
            {t.sub}
          </p>
        ) : null}
        {t.cta ? (
          <span
            className="absolute bottom-0 left-0 inline-block whitespace-nowrap rounded-[0.9cqw] bg-accent font-display font-bold text-white"
            style={{ fontSize: `${m.knop}cqw`, padding: `${m.knop * 0.75}cqw ${m.knop * 1.6}cqw`, ...(breed ? { position: 'static', marginTop: '2.2cqw' } : {}) }}
          >
            {t.cta}
          </span>
        ) : null}
        {m.pin ? (
          <span
            className="absolute bottom-0 left-0 font-display font-medium uppercase text-accent"
            style={{ fontSize: `${m.pin}cqw`, letterSpacing: '0.14em' }}
          >
            stevin.ai
          </span>
        ) : null}
      </div>
    </div>
  )
}
