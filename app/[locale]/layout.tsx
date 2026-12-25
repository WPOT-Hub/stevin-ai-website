import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { JetBrains_Mono } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { GoogleTagManagerHead, GoogleTagManagerBody } from '@/components/GoogleTagManager'
import { MicrosoftClarity } from '@/components/MicrosoftClarity'
import { AnalyticsEvents } from '@/components/analytics/AnalyticsEvents'
import { MetaPixel } from '@/components/MetaPixel'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MainShell from '@/components/MainShell'
import ConsentBanner from '@/components/ConsentBanner'
import Vraagbot from '@/components/Vraagbot'
import KennismakingLader from '@/components/rethink/KennismakingLader'
import SiteJsonLd from '@/components/SiteJsonLd'

// Fonts staan hier (niet in de root-layout) zodat de root pass-through blijft en
// de hele site statisch geprerenderd kan worden. Paden zijn ../../ want deze
// layout zit een niveau dieper dan de oude root-layout.
// W-445, 2 okt 2026: Medium en Black van InterDisplay zijn weg. Black werd nergens
// gebruikt, Medium op vier kleine labels (de browser pakt daar nu SemiBold). Elk
// gewicht kost 53 KiB op elke pagina; PageSpeed mobiel gaf de homepage een LCP van
// 8,9 s met 350 KiB aan fonts voor de eerste tekst.
// W-1070, 25 dec 2026: Medium is terug voor de labels boven de koppen (gids 23 dec).
// SemiBold ging ervoor uit de voorlading en staat, net als de schuine Bold voor
// citaten, als eigen @font-face in app/globals.css onder de naam interDisplay.
// Zelfde aantal bestanden vooraf als voorheen. Hernoem je interDisplay, pas dan ook
// globals.css aan.
const interDisplay = localFont({
  src: [
    { path: '../../public/fonts/InterDisplay-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/InterDisplay-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/InterDisplay-ExtraBold.woff2', weight: '800', style: 'normal' },
  ],
  variable: '--font-display-inter',
  display: 'swap',
})

// De italic staat hier bewust niet bij (W-333, 28 sep 2026). next/font laadt elk
// bestand in src vooraf, ook als de pagina geen schuine tekst heeft, en de
// italic was 380 KB op elke pagina. Hij staat nu als eigen @font-face in
// app/globals.css onder dezelfde familienaam; de browser haalt hem dan pas op
// als er echt schuine tekst staat. Die familienaam komt van de naam van deze
// constante: hernoem je interBody, pas dan ook globals.css aan.
const interBody = localFont({
  src: [
    { path: '../../public/fonts/InterVariable.woff2', style: 'normal', weight: '100 900' },
  ],
  variable: '--font-body-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-mono',
  display: 'swap',
})

interface Props {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params

  // Preview-deploys (new.stevin.ai en *.vercel.app) mogen nooit geindexeerd
  // worden; productie behoudt het normale gedrag.
  const previewRobots: Pick<Metadata, 'robots'> =
    process.env.VERCEL_ENV !== 'production' ? { robots: { index: false, follow: false } } : {}

  if (locale === 'nl') {
    return {
      ...previewRobots,
      metadataBase: new URL('https://stevin.ai'),
      alternates: { types: { 'application/rss+xml': 'https://stevin.ai/feed.xml' } },
      // Zelfde title en description als de homepage (vindbaarheidstoets 11 okt,
      // A2 en A4): geen "Alles blijft van jou" en geen "dag en nacht" meer.
      title: {
        default: 'Stevin.AI · AI-marketingbureau voor het mkb',
        template: '%s | Stevin.AI',
      },
      description: 'Dubbel winst, in omzet en in tijd. Stevin.AI is een AI-marketingbureau voor het mkb. We halen klanten binnen en bouwen agents die het werk eromheen doen.',
      openGraph: {
        type: 'website',
        locale: 'nl_NL',
        siteName: 'Stevin.AI',
        title: 'Stevin.AI · AI-marketingbureau voor het mkb',
        description: 'Dubbel winst, in omzet en in tijd. Stevin.AI is een AI-marketingbureau voor het mkb. We halen klanten binnen en bouwen agents die het werk eromheen doen.',
        url: 'https://stevin.ai',
        images: [
          {
            url: '/opengraph-image',
            width: 1200,
            height: 630,
            // Wat er op het beeld staat (app/[locale]/opengraph-image.tsx).
            alt: 'Stevin.AI: Wonder? Het is geen wonder. Het is Stevin.',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Stevin.AI · AI-marketingbureau voor het mkb',
        description: 'Dubbel winst, in omzet en in tijd. Stevin.AI is een AI-marketingbureau voor het mkb. We halen klanten binnen en bouwen agents die het werk eromheen doen.',
        images: ['/opengraph-image'],
      },
    }
  }

  return {
    ...previewRobots,
    metadataBase: new URL('https://stevin.ai'),
    title: {
      default: 'Stevin.AI · We set your marketing right. Your accounts stay yours.',
      template: '%s | Stevin.AI',
    },
    description: 'Stevin sets your marketing up right and watches it day and night. First a diagnosis on your own data, then a proposal. Your accounts and data stay yours.',
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      siteName: 'Stevin.AI',
      title: 'Stevin.AI · We set your marketing right. Your accounts stay yours.',
      description: 'Stevin sets your marketing up right and watches it day and night. Your accounts stay yours.',
      url: 'https://stevin.ai/en',
      images: [
        {
          url: '/en/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Stevin.AI · We set your marketing right. Your accounts stay yours.',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Stevin.AI · We set your marketing right. Your accounts stay yours.',
      description: 'Stevin sets your marketing up right and watches it day and night. Your accounts stay yours.',
      images: ['/en/opengraph-image'],
    },
  }
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!routing.locales.includes(locale as 'nl' | 'en')) {
    notFound()
  }

  // Enable static rendering for this locale
  setRequestLocale(locale)

  // Alleen de vertalingen die client-componenten echt lezen gaan mee naar de
  // browser. Eerst gingen alle 41 namespaces mee (153 KB nl.json) op ELKE
  // pagina, als data in de HTML: pagina's van 230 tot 300 KB en seconden
  // parseerwerk op een telefoon (Lighthouse 17 okt 2026: TBT 1,4 s op /).
  // Server-componenten lezen hun teksten op de server en hebben dit niet
  // nodig. Gebruik je useTranslations in een nieuw client-component, zet de
  // namespace dan hier bij.
  const alle = await getMessages()
  const CLIENT_NAMESPACES = ['nav', 'footer', 'integraties', 'wachtlijst'] as const
  const messages = Object.fromEntries(
    CLIENT_NAMESPACES.filter((k) => k in alle).map((k) => [k, alle[k]]),
  )

  return (
    <html lang={locale} className={`${interDisplay.variable} ${interBody.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <SiteJsonLd />
          <GoogleTagManagerHead />
          <GoogleTagManagerBody />
          <MicrosoftClarity />
          <AnalyticsEvents />
          <MetaPixel />
          <Header />
          <MainShell>
            {children}
          </MainShell>
          <Footer />
          <ConsentBanner />
          <KennismakingLader />
          <Vraagbot />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
