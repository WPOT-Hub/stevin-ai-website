import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkSocial from '@/components/rethink/RethinkSocial'

type Props = { params: Promise<{ locale: string }> }

// Gemeten volumes (Google Ads API, 25 jul 2026, NL): social media uitbesteden
// 320, facebook advertenties uitbesteden 140, facebook marketing uitbesteden 90,
// social media beheer uitbesteden 70, linkedin adverteren 50, meta ads 40,
// tiktok ads 30, linkedin ads 30. Samen ruim 500 per maand. Bewust EEN pagina:
// per kanaal een aparte pagina zou vijf dunne pagina's opleveren voor 30 tot 140
// zoekopdrachten elk, en dat is dezelfde fout als de gesnoeide doelgroeppagina's.
// De pagina zelf staat in components/rethink/RethinkSocial.tsx (W-535).

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return localizedMetadata({
    path: '/social-media-uitbesteden',
    locale,
    // W-860 (19 nov 2026): korter en met de prijs erin. De vorige titel was met het achtervoegsel 73 tekens en
    // werd afgekapt; 546 vertoningen op plaats 7,1 leverden nul klikken op (Search Console, 20 okt tot 16 nov).
    title: 'Social media uitbesteden vanaf €1.399 per maand',
    // W-535: was 'vanaf 399'. Uitbesteden is vanaf 1.399 (wij worden jouw bureau); 399 is zelf doen.
    // W-909: euroteken en excl. btw erbij. "Vaste prijs" is eruit om binnen 155 tekens te blijven
    // (met die woorden erbij 167, en dan kapt metaOmschrijving de laatste zin af); nu 154.
    description:
      'Facebook, Instagram, LinkedIn en TikTok uitbesteden vanaf €1.399 per maand, excl. btw. Geen opslag op je budget, accounts op jouw naam. Gemeten tot omzet.',
  })
}

export default async function SocialMediaUitbestedenPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  // W-931: tot 30 nov 2026 stond hieronder ook de oude pagina, in het Nederlands
  // en het Engels. Die werd sinds W-535 nergens meer geserveerd (Nederlands gaat
  // naar de Rethink-pagina, elke /en-URL geeft een 410 in middleware.ts) en er
  // stonden oude prijzen in. Komt /en ooit terug, dan geeft deze route een 404 in
  // plaats van een Nederlandse pagina onder een Engels adres.
  if (locale !== 'nl') notFound()
  return <RethinkSocial />
}
