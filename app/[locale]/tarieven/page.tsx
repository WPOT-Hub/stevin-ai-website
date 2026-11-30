import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { localizedMetadata } from '@/lib/seo'
import RethinkTarieven from '@/components/rethink/RethinkTarieven'

type Props = { params: Promise<{ locale: string }> }

// De tarievenpagina. De pagina zelf staat in
// components/rethink/RethinkTarieven.tsx: twee pakketten, in de stijl van de
// homepage (W-535). De eerdere versie met drie smaken (D-019, 28 jul 2026) staat
// in de git-geschiedenis van dit bestand.

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  return localizedMetadata({
    path: '/tarieven',
    locale,
    // W-078, 13 sep 2026: heette alleen 'Tarieven'. Gemeten koopvraag: "Wat zijn
    // de gemiddelde kosten voor het uitbesteden van advertentiebeheer aan een
    // bureau, en hoe vergelijk je dat?" Daar geeft deze pagina antwoord op.
    // W-535 (zoekwoorden 12 okt): "marketing uitbesteden" 480 per maand; de H1 zegt al marketing.
    title: 'Marketing uitbesteden: wat het kost',
    description:
      'Vanaf €1.399 per maand als wij jouw bureau zijn, vanaf €399 als je het zelf doet, excl. btw. De prijs hangt af van het werk, niet van je advertentiebudget.',
  })
}

export default async function PreviewTarieven({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  // W-931: tot 30 nov 2026 stond hieronder ook de oude pagina, in het Nederlands
  // en het Engels. Die werd sinds W-535 nergens meer geserveerd (Nederlands gaat
  // naar de Rethink-pagina, elke /en-URL geeft een 410 in middleware.ts) en er
  // stonden oude prijzen in. Komt /en ooit terug, dan geeft deze route een 404 in
  // plaats van een Nederlandse pagina onder een Engels adres.
  if (locale !== 'nl') notFound()
  return <RethinkTarieven />
}
