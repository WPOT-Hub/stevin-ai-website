import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkBrandbook from '@/components/rethink/RethinkBrandbook'

// W-972: nieuwe NL-pagina. Staat nog niet in de sitemap tot Koen de tekst goedkeurt.
type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return localizedMetadata({
    path: '/brandbook',
    locale,
    title: 'Jouw brandbook × Stevin.AI',
    description:
      'Koppel het brandbook van je bureau aan Stevin. Je team vraagt in gewone taal om een poster of post, met het juiste logo, de juiste toon en goedgekeurde opmaak.',
    translated: false,
  })
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  if (locale === 'en') notFound()
  setRequestLocale(locale)
  return <RethinkBrandbook />
}
