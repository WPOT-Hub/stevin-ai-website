'use client'

// VERGRENDELD (W-567, 17 okt 2026): de kleurwissel van deze header volgt de
// achtergrond onder de balk. Goedgekeurd door Koen en niet meer aanpassen.
// scripts/check-header-lock.ts draait in prebuild en laat de build falen als
// dat gedrag verandert.

import { useState, useEffect, type ComponentProps } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { Link, usePathname } from '@/i18n/navigation'
import Logo from './Logo'
import LanguageSwitcher from './LanguageSwitcher'

// De knop in de kop: tekst, pijl en een blauwe streep eronder, zonder vlak
// (W-1063, Koen koos deze op 25 dec 2026 uit drie richtingen). Streep en pijl
// met open punt komen uit de huisstijlgids. De tekst volgt de kleurwissel van
// de balk. Het tikvlak is 44px hoog, de streep zit dichter op de tekst.
// Onder 360 breed valt de pijl weg, anders raakt de knop het logo (W-931).
function KopKnop({
  dark,
  className = '',
  children,
  ...rest
}: ComponentProps<typeof Link> & { dark: boolean }) {
  return (
    <Link
      {...rest}
      className={`group inline-flex h-11 flex-none items-center whitespace-nowrap font-display text-[14px] font-bold leading-none transition-colors duration-500 ${
        dark ? 'text-white' : 'text-primary'
      } ${className}`}
    >
      <span className="inline-flex h-[30px] items-center gap-2.5 border-b-2 border-accent">
        {children}
        <svg
          className="h-3 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none max-[359px]:hidden"
          viewBox="0 0 16 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M0 6h14M9 1l5 5-5 5" />
        </svg>
      </span>
    </Link>
  )
}

export default function Header() {
  const t = useTranslations('nav')
  const locale = useLocale()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  // Pagina's met een lichte hero: daar blijft de header wit, anders staat er
  // witte tekst op een witte achtergrond.
  // Let op bij het toevoegen van een pagina: een DONKERE hero hoort hier NIET
  // in en moet zelf `-mt-[72px]` dragen met 72px extra top-padding, zodat hij
  // onder de transparante header door schuift. Staat een donkere hero hier wel
  // in, dan krijg je een witte glasband bovenop de hero (fout op /integraties,
  // gevonden 25 jul 2026).
  const lightHeroPages = ['/contact']
  const isLightHero = lightHeroPages.some(p => pathname === p || pathname.startsWith(p + '/'))
  // W-535: de korte navigatie van de nieuwe homepage (Zo werkt Stevin,
  // Tarieven, Plan een kennismaking) geldt sinds het snoeien voor de hele
  // Nederlandse site. De reden om dat uit te stellen (interne links naar
  // /diensten, /mkb en /voor-ondernemers) is weg: die pagina's hebben nu een
  // 301. De naam isNieuweHome is gebleven omdat de knopstijl en de
  // data-cta-namen eraan hangen.
  const isNieuweHome = locale === 'nl'

  // Ook meteen bij het openen kijken, en bij een pagina die Safari uit het
  // geheugen terughaalt (terugknop): opent de pagina al halverwege, dan kwam
  // er geen scrollsignaal en bleef de balk doorzichtig boven de inhoud
  // (Koen, iPhone, stevin.ai/laurentius, 17 okt 2026).
  // De kleur van de balk volgt wat er ONDER de balk ligt, niet hoe ver je
  // gescrold bent. Eerst wisselde hij na 60px naar licht met het blauwe logo,
  // terwijl op een telefoon de donkere hero (100svh plus het brein) nog
  // een heel scherm doorliep: een lichte balk met blauw logo boven donkere
  // inhoud, op elke pagina met een donkere bovenkant (Koen, iPhone, 17 okt
  // 2026). Nu kijken we naar het element net onder de balk en zijn
  // achtergrondkleur. Elementen met pointer-events-none (de gloed, het brein)
  // slaat elementFromPoint over, zodat we de sectie zelf vinden.
  // Alleen achtergronden over de volle breedte tellen: een donkere kaart in
  // een witte pagina (de CTA-kaart onder een Journal-artikel, de kaarten in
  // het Journal-overzicht) liet de balk anders even donker worden en weer
  // wit, een flits van een paar honderd pixel scrollen (gezien 17 okt 2026).
  const [overDark, setOverDark] = useState(!isLightHero)

  useEffect(() => {
    let frame = 0
    const isDonker = (el: Element | null): boolean | null => {
      const volleBreedte = window.innerWidth * 0.9
      while (el && el !== document.documentElement) {
        const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)
        if (m && m.length >= 3 && el.getBoundingClientRect().width >= volleBreedte) {
          const [r, g, b] = m.map(Number)
          const a = m.length >= 4 ? Number(m[3]) : 1
          if (a > 0.5) return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128
        }
        el = el.parentElement
      }
      return null
    }
    const meet = () => {
      frame = 0
      setScrolled(window.scrollY > 60)
      const header = document.querySelector('header')
      const y = (header?.getBoundingClientRect().bottom ?? 64) + 1
      const donker = isDonker(document.elementFromPoint(window.innerWidth / 2, y))
      setOverDark(donker ?? !isLightHero)
    }
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(meet)
    }
    meet()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    window.addEventListener('pageshow', handleScroll)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('pageshow', handleScroll)
    }
  }, [pathname, isLightHero])

  // W-535: de dropdowns Diensten en Voor wie zijn weg. In het Engels bleef er
  // niets van over: /en/diensten, /en/seo, /en/geo en /en/marketing-automation
  // gaan met een 301 naar /en/platform, de Engelse uitbesteed-pagina's en
  // /en/leadopvolging geven 410, en alle doelgroep- en sectorpagina's zijn weg
  // of omgeleid. Het Engelse menu is dus Platform, Tarieven en Contact.
  // Tarieven stond nergens in de navigatie, terwijl daar de drie smaken staan
  // die de hele positionering dragen. Gemeten 17 aug 2026: 15 links in de
  // header, 40 in de footer, en geen enkele naar /tarieven.
  // Klantverhalen hoort hier ook thuis, maar pas als er iets op staat dat een
  // prospect kan nakijken. De echte cijfers komen na 1 september.
  // Werkwijze is er 4 sep 2026 uit (W-042). Die pagina vertelde een tweede,
  // afwijkend verhaal (koppelen, vergelijken, activeren, verbeteren) dat de
  // homepage tegensprak, en had nul zoekvertoningen, dus omgooien kon zonder
  // SEO-risico. De inhoud zit nu in /platform, de URL redirect daarheen.
  // Op de nieuwe homepage: Zo werkt Stevin (/platform) en Tarieven, plus de
  // knop die het kennismakingsvenster opent. Samenwerken komt in het menu
  // zodra die pagina bestaat.
  // W-860: op een advertentiepagina (/lp/...) geen menu, alleen logo en knop.
  const advertentie = pathname.startsWith('/lp/')
  const navItems = advertentie
    ? []
    : isNieuweHome
    ? [
        { label: 'Zo werkt Stevin', href: '/platform' },
        { label: t('tarieven'), href: '/tarieven' },
      ]
    : [
        { label: t('tarieven'), href: '/tarieven' },
        { label: t('contact'), href: '/contact' },
      ]
  const ctaHref = isNieuweHome ? '/kennismaking' : '/contact'
  const ctaLabel = isNieuweHome ? 'Plan een kennismaking' : t('cta')

  // Donker = wit logo en witte tekst. Boven donkere inhoud is de balk
  // doorzichtig (bovenaan) of donker glas (gescrold); boven lichte inhoud wit
  // glas met het blauwe logo.
  const showDark = overDark && !mobileOpen

  // backdrop-filter staat bewust NIET in de transition: die overgang laat
  // iPhone Safari elk frame de vervaging opnieuw rekenen en dat gaf haperend
  // scrollen.
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
        !showDark
          ? scrolled
            ? 'nav-glass bg-white/85 border-border/40 shadow-sm'
            : 'nav-glass bg-white/70 border-border/20'
          : scrolled
            ? 'nav-glass bg-primary/85 border-white/10'
            : 'bg-white/0 border-white/0'
      }`}
    >
      {/* W-931: onder 360 breed een smallere zijmarge. Met px-6 bleef er op 320
          breed 272px over voor logo (118), knop Kennismaken en menuknop, en dan
          raakte het logo de knop. Raakt de vergrendelde kleurwissel (W-567) niet. */}
      <div className="mx-auto max-w-[1760px] px-4 min-[360px]:px-6 sm:px-8 lg:px-10">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="relative" style={{ width: 118, height: 19 }}>
              <span className={`absolute inset-0 transition-opacity duration-500 ${showDark ? 'opacity-100' : 'opacity-0'}`}>
                <Logo variant="mono-white" width={118} height={19} />
              </span>
              <span className={`absolute inset-0 transition-opacity duration-500 ${showDark ? 'opacity-0' : 'opacity-100'}`}>
                <Logo variant="primary" width={118} height={19} />
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden min-w-0 items-center gap-4 lg:flex 2xl:gap-6">
            {!isNieuweHome && (<>
            {/* Platform: gewone link, geen dropdown meer (W-042). De pagina is
                een verhaal geworden; hem in de nav weer opknippen in vier ankers
                werkt daartegen, en die ankers bestonden na de herbouw niet meer. */}
            <Link
              href="/platform"
              className={`flex-none whitespace-nowrap text-[13px] font-medium transition-colors ${
                showDark
                  ? 'text-white/70 hover:text-white'
                  : 'text-slate-600 hover:text-primary'
              }`}
            >
              {t('platform')}
            </Link>

            </>)}

            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex-none whitespace-nowrap text-[13px] font-medium transition-colors ${
                  showDark
                    ? 'text-white/70 hover:text-white'
                    : 'text-slate-600 hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Taalschakelaar alleen op de Engelse pagina's, om terug te kunnen naar
                NL. Koen, 12 okt: zolang de Engelse pagina's de oude zijn, de
                schakelaar weg op de Nederlandse site. */}
            {!isNieuweHome && <LanguageSwitcher dark={showDark} />}

            <KopKnop
              href={ctaHref}
              dark={showDark}
              data-cta={isNieuweHome ? 'header_kennismaking' : undefined}
              data-open-kennismaking={isNieuweHome ? '' : undefined}
              className={isNieuweHome ? '' : 'max-2xl:hidden'}
            >
              {ctaLabel}
            </KopKnop>
          </nav>

          <div className="flex items-center gap-1 lg:hidden">
            {/* Op de nieuwe homepage ook onder lg een knop in beeld: op een
                telefoon valt de heroknop onder de vouw, en daarna volgen twee
                vastgezette scrollstukken (nakijkronde 11 okt, hoog). Zelfde
                venster als de knop op desktop. */}
            {isNieuweHome && (
              <KopKnop
                href="/kennismaking"
                dark={showDark}
                data-cta="header_kennismaking_mobiel"
                data-open-kennismaking=""
                className="mr-1"
              >
                Kennismaken
              </KopKnop>
            )}
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2.5 transition-colors duration-500 ${showDark ? 'text-white' : 'text-primary'} ${advertentie ? 'hidden' : ''}`}
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-border">
          <div className="px-4 py-6 space-y-1 min-[360px]:px-6">
            {!isNieuweHome && (<>
            {/* Platform: gewone link, geen accordeon meer (W-042). */}
            <Link
              href="/platform"
              className="block w-full text-base font-medium text-primary py-3 border-b border-border/50"
              onClick={() => setMobileOpen(false)}
            >
              {t('platform')}
            </Link>

            </>)}

            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-base font-medium text-primary py-3 border-b border-border/50"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Taalschakelaar mobiel: zelfde regel als hierboven. */}
            {!isNieuweHome && (
              <div className="py-3 border-b border-border/50">
                <LanguageSwitcher />
              </div>
            )}

            <div className="pt-4">
              <Link
                href={ctaHref}
                data-cta={isNieuweHome ? 'menu_kennismaking' : undefined}
                data-open-kennismaking={isNieuweHome ? '' : undefined}
                className={`block w-full text-center px-5 py-3.5 text-sm font-semibold rounded-xl transition-colors ${isNieuweHome ? 'bg-accent text-white hover:brightness-110' : 'bg-accent text-white hover:bg-accent-dark'}`}
                onClick={() => setMobileOpen(false)}
              >
                {ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
