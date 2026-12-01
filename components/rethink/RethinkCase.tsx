import type { ReactNode } from 'react'
import { Link } from '@/i18n/navigation'
import { DonkerBlok, Kennismaken, PaginaKop, Punten, h2Stijl, tekst } from './RethinkBlokken'

// Klantcase (W-860). Een case noemt een klant bij naam en gebruikt alleen
// cijfers die in het klantdossier staan (KLANTFEITEN.md in Stevin-company).
// De pagina's staan op noindex en niet in de sitemap tot de klant akkoord is.

export type Case = {
  eyebrow: string
  kop: string
  accent: string
  lede: string
  probleemKop: string
  problemen: { t: string; d: string }[]
  aanpakKop: string
  aanpakZin: string
  aanpak: { t: string; d: string }[]
  uitkomstKop: string
  cijfers: { getal: string; uitleg: string }[]
  bron: string
  knop: string
  /** Blok boven het label in de kop, bijvoorbeeld het logo van de klant (W-946). */
  boven?: ReactNode
  /** Beeld direct onder de kop (W-860). */
  beeld?: ReactNode
  /** Beeld in de band 'wat we deden'. */
  aanpakBeeld?: ReactNode
  /** Beeld boven de cijfers. */
  uitkomstBeeld?: ReactNode
  /** Link naar een verwante case, onder de bron. */
  verwant?: { tekst: string; label: string; href: string }
  /** Link naar de dienstpagina die bij deze case hoort (W-911). */
  dienst?: { tekst: string; label: string; href: string }
}

/**
 * advertentie: de versie waar een advertentie op landt (/lp/case/..., W-912).
 * De zin uit het advertentiebeeld staat boven de kop, met een zin die de stap
 * naar de case maakt, en de links naar andere pagina's onderaan vallen weg
 * (zelfde regel als /lp/marketingbureau-breda, W-860).
 */
export default function RethinkCase({ c, advertentie }: { c: Case; advertentie?: { zin: string; brug: string } }) {
  return (
    <main className="bg-white">
      <PaginaKop
        eyebrow={c.eyebrow}
        kop={c.kop}
        accent={c.accent}
        knop={c.knop}
        lede={<p className="m-0">{c.lede}</p>}
        boven={
          advertentie ? (
            <div className="mb-12 max-w-[760px] border-l-4 border-accent pl-5 sm:pl-6">
              <p
                className="m-0 text-balance font-display font-extrabold text-primary"
                style={{ fontSize: 'clamp(26px, 3vw, 40px)', letterSpacing: '-0.03em', lineHeight: '1.08' }}
              >
                {advertentie.zin}
              </p>
              <p className={`m-0 mt-3 ${tekst}`}>{advertentie.brug}</p>
            </div>
          ) : (
            c.boven
          )
        }
      />

      {c.beeld ? <section className="px-6 pb-4"><div className="mx-auto max-w-[1152px]">{c.beeld}</div></section> : null}

      <section className="px-6 pb-24 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            {c.probleemKop}
          </h2>
          <Punten items={c.problemen} />
        </div>
      </section>

      <DonkerBlok seed={41} label="Wat we deden">
        <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-white" style={h2Stijl}>
          {c.aanpakKop}
        </h2>
        <p className="m-0 mt-6 max-w-[620px] text-[18px] leading-[1.6] text-white/75">{c.aanpakZin}</p>
        <Punten items={c.aanpak} donker />
        {c.aanpakBeeld ? <div className="mt-14">{c.aanpakBeeld}</div> : null}
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            {c.uitkomstKop}
          </h2>
          {c.uitkomstBeeld ? <div className="mt-10">{c.uitkomstBeeld}</div> : null}
          <dl className="m-0 mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {c.cijfers.map((x) => (
              <div key={x.uitleg} className="border-t border-border pt-5">
                <dt className="font-display text-[34px] font-extrabold text-primary" style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}>
                  {x.getal}
                </dt>
                <dd className="m-0 mt-2.5 text-[16px] leading-[1.55] text-[#2A3A54]">{x.uitleg}</dd>
              </div>
            ))}
          </dl>
          <p className={`m-0 mt-10 max-w-[680px] ${tekst}`}>{c.bron}</p>
          {c.verwant && !advertentie ? (
            <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
              {c.verwant.tekst}{' '}
              <Link href={c.verwant.href} className="font-semibold text-accent underline underline-offset-4">
                {c.verwant.label}
              </Link>
            </p>
          ) : null}
          {c.dienst && !advertentie ? (
            <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
              {c.dienst.tekst}{' '}
              <Link href={c.dienst.href} className="font-semibold text-accent underline underline-offset-4">
                {c.dienst.label}
              </Link>
            </p>
          ) : null}
        </div>
      </section>

      <Kennismaken />
    </main>
  )
}
