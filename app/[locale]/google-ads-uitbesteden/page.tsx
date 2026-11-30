import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkGoogleAds from '@/components/rethink/RethinkGoogleAds'

type Props = { params: Promise<{ locale: string }> }

// SEO-speerpunt uit doc 14b: "google ads uitbesteden" (1.000/mnd NL) plus
// satellieten (sea uitbesteden 720, adwords-varianten 320+320, shopping 170,
// kosten 70), samen ruim 2.500 BOFU-zoekopdrachten. Frame-kanteling per doc 14:
// de zoekterm bedienen, maar de belofte omdraaien naar uitbesteden ZONDER de
// controle en je data te verliezen. Kosten staan als SECTIE op deze pagina,
// niet als aparte URL (pricing en cost ranken 92% van de tijd samen).
// De pagina zelf staat in components/rethink/RethinkGoogleAds.tsx (W-535).

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return localizedMetadata({
    path: '/google-ads-uitbesteden',
    locale,
    // W-535 (zoekwoorden 12 okt): kosten in de titel, was 'Google Ads uitbesteden, alles blijft van jou'.
    title: 'Google Ads uitbesteden: wat het kost en wat je krijgt',
    // W-535: was 'Vanaf 399'. Uitbesteden is vanaf 1.399 (wij worden jouw bureau); 399 is zelf doen.
    // W-909: euroteken en excl. btw erbij; 154 tekens, de grens van metaOmschrijving is 155.
    description:
      'Wij worden jouw bureau vanaf €1.399 per maand, zelf doen kan vanaf €399, excl. btw. Accounts op je eigen naam, meten tot omzet en geen marge op je budget.',
  })
}

export default async function GoogleAdsUitbestedenPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  // W-931: tot 30 nov 2026 stond hieronder ook de oude pagina, in het Nederlands
  // en het Engels. Die werd sinds W-535 nergens meer geserveerd (Nederlands gaat
  // naar de Rethink-pagina, elke /en-URL geeft een 410 in middleware.ts) en er
  // stonden oude prijzen in. Komt /en ooit terug, dan geeft deze route een 404 in
  // plaats van een Nederlandse pagina onder een Engels adres.
  if (locale !== 'nl') notFound()
  return <RethinkGoogleAds />
}
