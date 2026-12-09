import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkDynamischeAds from '@/components/rethink/RethinkDynamischeAds'

type Props = { params: Promise<{ locale: string }> }

// W-991 (eerst geclaimd als W-988): concept op Koens vraag van 9 dec 2026: dezelfde Stevin-advertentie op een abri,
// in de feed van Meta en als display op een nieuwssite. Bewust noindex en niet
// in de sitemap tot Koen tekst en preview heeft goedgekeurd (extra pagina is een
// kostenpost tot hij zich bewijst, REGEL 8). Zonder zoekintentie-onderzoek voor
// deze term is dit een pagina om te delen, niet om op te ranken.

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const basis = localizedMetadata({
    path: '/dynamische-ads',
    locale,
    title: 'Dynamische ads: één advertentie, elke plek',
    description:
      'Dezelfde advertentie op straat, in de feed van Meta en op een nieuwssite, elk in de juiste vorm. En welke versie opdrachten oplevert.',
    translated: false,
  })
  return { ...basis, robots: { index: false, follow: true } }
}

export default async function DynamischeAdsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  if (locale !== 'nl') notFound()
  return <RethinkDynamischeAds />
}
