import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { localizedMetadata } from '@/lib/seo'
import { Link } from '@/i18n/navigation'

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
    <main>
      {/* Hero */}
      <section className="bg-primary -mt-[72px]" style={{ padding: 'calc(96px + 72px) 24px 80px' }}>
        <div className="mx-auto max-w-[1200px]">
          <p className="text-[#3D8EFF] text-[13px] font-display font-bold tracking-[0.08em] uppercase mb-7 flex items-center gap-[14px]">
            <span className="inline-block w-7 h-px bg-[#3D8EFF] opacity-60 flex-shrink-0" aria-hidden="true" />
            {t('eyebrow')}
          </p>
          <h1
            className="font-display font-extrabold text-white leading-[1.02] tracking-[-0.035em]"
            style={{ fontWeight: 700, fontSize: 'clamp(40px, 4.6vw, 64px)' }}
          >
            {t('h1')}
          </h1>
          <p className="text-white/60 leading-[1.55]" style={{ fontSize: '20px', maxWidth: '540px', marginTop: '24px' }}>
            {t('sub')}
          </p>
        </div>
      </section>

      {/* Cases grid */}
      <section className="bg-white" style={{ padding: '80px 24px' }}>
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 gap-0 border-t border-border">
            {caseStudies.filter((cs) => cs.openbaar !== false).map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="group border-b border-border py-10 flex flex-col sm:flex-row sm:items-center gap-6 hover:bg-surface transition-colors px-2"
              >
                <div className="flex-1">
                  <span className="text-[#3D8EFF] text-[12px] font-display font-bold tracking-[0.08em] uppercase mb-4 block">
                    {cs.industry}
                  </span>
                  <h2 className="text-[19px] font-display font-bold text-primary mb-2 leading-tight group-hover:text-[#3D8EFF] transition-colors">
                    {cs.title}
                  </h2>
                  <p className="text-[15px] text-muted leading-[1.6]">{cs.subtitle}</p>
                </div>
                <div className="flex-shrink-0 sm:w-[280px]">
                  <p className="text-4xl font-display font-extrabold text-[#3D8EFF]">{cs.metric}</p>
                  <p className="text-sm text-muted">{cs.metricLabel}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="text-muted mb-4 text-[15px]">{t('more_soon')}</p>
            <Link
              href="/contact"
              className="inline-flex px-6 py-3 text-sm font-semibold text-white bg-accent text-white rounded-xl hover:bg-accent-dark transition-colors"
            >
              {t('be_next')}
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
