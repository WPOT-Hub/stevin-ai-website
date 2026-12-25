import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkWerkspot from '@/components/rethink/RethinkWerkspot'
import { BRANCHES, getBranche } from '@/data/werkspot-alternatief'

// W-973: concept. noindex en niet in de sitemap tot Koen de tekst heeft gezien.
// Alleen Nederlands, /en canonicalt naar de Nederlandse pagina. Tot het akkoord
// geeft productie een 404, zodat alleen de voorbeeldversie hem toont.
type Props = { params: Promise<{ locale: string; branche: string }> }

export function generateStaticParams() {
  return BRANCHES.map((b) => ({ branche: b.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, branche } = await params
  const b = getBranche(branche)
  if (!b) return {}
  return {
    ...localizedMetadata({
      path: `/werkspot-alternatief/${b.slug}`,
      locale,
      title: b.titel,
      description: b.omschrijving,
      translated: false,
    }),
    robots: { index: false, follow: false },
  }
}

export default async function Page({ params }: Props) {
  const { locale, branche } = await params
  if (process.env.VERCEL_ENV === 'production') notFound()
  setRequestLocale(locale)
  const b = getBranche(branche)
  if (!b) notFound()
  return <RethinkWerkspot branche={b} />
}
