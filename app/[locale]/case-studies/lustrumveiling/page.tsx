import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkCase from '@/components/rethink/RethinkCase'
import { CASE, META } from '@/components/rethink/cases/lustrumveiling'

// W-946. De inhoud staat in components/rethink/cases/lustrumveiling.tsx.
// Bewust verstopt: noindex, niet in de sitemap, het overzicht of de carrousel
// tot de school akkoord is op de naam en het bedrag (zelfde regel als de andere
// cases, zie components/rethink/RethinkCase.tsx).
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return {
    ...localizedMetadata({
      path: META.path,
      locale,
      title: META.title,
      description: META.description,
      translated: false,
    }),
    robots: { index: false, follow: true },
  }
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  return <RethinkCase c={CASE} />
}
