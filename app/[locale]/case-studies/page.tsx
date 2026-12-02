import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { localizedMetadata } from '@/lib/seo'
import { Link } from '@/i18n/navigation'
import { Kennismaken, PaginaKop, h2Stijl, tekst } from '@/components/rethink/RethinkBlokken'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'case_studies' })
  // W-078, 13 sep 2026: noindex zolang de pagina leeg was. Sinds 23 nov 2026
  // (W-860) staan er drie echte cases op, dus indexeerbaar op Koens go.
  return {
    ...localizedMetadata({
      path: '/case-studies',
      locale,
      // W-911: de titel was "Bewezen in de praktijk., Stevin | Stevin.AI".
      title: locale === 'nl' ? 'Klantcases: wat we voor klanten deden' : `${t('h1')}, Stevin`,
      description: t('sub'),
    }),
    robots: { index: true, follow: true },
  }
}

export default async function CaseStudiesPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('case_studies')

  // 17 aug 2026 leeggemaakt, omdat er een cijfer stond dat niemand kon nakijken.
  // 23 nov 2026 (W-860) gevuld met drie echte klantcases: alleen aantallen en
  // verhoudingen uit de klantdossiers, geen bedragen en geen citaten zonder akkoord.
  const caseStudies: Array<{
    slug: string
    openbaar?: boolean
    industry: string
    title: string
    subtitle: string
    metric: string
    metricLabel: string
  }> = [
    {
      slug: 'hans-schepers',
      industry: 'Stoffering',
      title: 'Bijna drie keer zoveel aanvragen voor Hans.',
      subtitle: 'Advertenties gericht op herstofferen en reparatie, het werk dat hij het liefst doet.',
      metric: 'Bijna 3x',
      metricLabel: 'zoveel aanvragen per maand',
    },
    {
      slug: 'ecomy-energie',
      industry: 'Energie',
      title: 'Nieuw logo, nieuwe site en een check die je dak tekent.',
      subtitle: 'Een installateur in Wijchen kreeg in een paar weken het hele merk opnieuw.',
      metric: '342',
      metricLabel: 'gemeenten met een eigen leningregeling',
    },
    {
      slug: 'sterker-witgoed',
      industry: 'Webwinkel in witgoed',
      title: '667 handelingen in acht weken, elk met bewijs vastgelegd.',
      subtitle: 'Productfeed hersteld en een begeleide livegang van de nieuwe site.',
      metric: '667',
      metricLabel: 'handelingen in acht weken',
    },
  ]

  return (
    <main className="bg-white">
      <PaginaKop eyebrow={t('eyebrow')} kop={t('h1')} lede={<p className="m-0">{t('sub')}</p>} knop="case_overzicht_kop" />

      <section className="px-6 pb-24 pt-8">
        <div className="mx-auto max-w-[1152px]">
          <ul className="m-0 grid list-none grid-cols-1 gap-0 border-t border-border p-0">
            {caseStudies.filter((cs) => cs.openbaar !== false).map((cs) => (
              <li key={cs.slug} className="border-b border-border">
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="group flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:gap-12"
                >
                  <div className="max-w-[640px]">
                    <span className="mb-4 block font-display text-[12px] font-bold uppercase tracking-[0.12em] text-accent">
                      {cs.industry}
                    </span>
                    <h2 className="m-0 font-display font-extrabold text-primary transition-colors group-hover:text-accent" style={{ ...h2Stijl, fontSize: 'clamp(22px, 2.2vw, 30px)' }}>
                      {cs.title}
                    </h2>
                    <p className={`m-0 mt-3 ${tekst}`}>{cs.subtitle}</p>
                  </div>
                  <div className="flex-shrink-0 sm:w-[280px]">
                    <p className="m-0 font-display text-[40px] font-extrabold text-primary" style={{ letterSpacing: '-0.02em', lineHeight: '1.1' }}>
                      {cs.metric}
                    </p>
                    <p className="m-0 mt-2 text-[16px] leading-[1.55] text-[#2A3A54]">{cs.metricLabel}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Kennismaken />
    </main>
  )
}
