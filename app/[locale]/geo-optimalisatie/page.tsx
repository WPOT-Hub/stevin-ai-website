import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkGeo from '@/components/rethink/RethinkGeo'

// W-973: live op Koens go (25 dec 2026, "Ggogoooo"). In app/sitemap.ts onder
// nlOnlyPages, en /geo in data/redirects.json wijst hierheen. Alleen Nederlands.
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    ...localizedMetadata({
      path: '/geo-optimalisatie',
      locale,
      title: 'GEO optimalisatie: word genoemd door ChatGPT en Gemini',
      description:
        'Zo kom je in de antwoorden van ChatGPT, Gemini en Perplexity. Wat GEO is, waar een AI zijn antwoord haalt en hoe wij elke week meten of je erin staat.',
      translated: false,
    }),
  }
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  if (locale !== 'nl') notFound()
  setRequestLocale(locale)
  return <RethinkGeo />
}
