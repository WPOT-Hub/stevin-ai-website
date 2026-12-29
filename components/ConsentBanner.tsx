'use client'

import { useState, useEffect, useRef } from 'react'
import { getStoredConsent, storeConsent, updateGoogleConsent, hasAnalyticsConsent, type ConsentChoice } from '@/lib/consent'
import { ChevronDown, ChevronRight } from 'lucide-react'
import Logo from '@/components/Logo'
import { pushDataLayerEvent } from '@/lib/datalayer'

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer flex-shrink-0">
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <div className="relative w-12 h-[26px] bg-slate-500 rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-[22px]" />
    </label>
  )
}

type Tab = 'toestemming' | 'details' | 'over'
const TABS: { id: Tab; label: string }[] = [
  { id: 'toestemming', label: 'Toestemming' },
  { id: 'details', label: 'Details' },
  { id: 'over', label: 'Over' },
]

// Gelijk aan de cookietabel op /privacy (gemeten 13 nov 2026). Wijzigt die
// tabel, wijzig dan deze lijst mee: het getal achter de kop telt de namen.
const SOORTEN = {
  noodzakelijk: {
    label: 'Noodzakelijk',
    tekst: 'Nodig om de website te laten werken. Deze staan altijd aan.',
    cookies: [
      ['NEXT_LOCALE', 'stevin.ai', 'onthoudt je taalkeuze'],
      ['stevin_consent', 'stevin.ai', 'onthoudt je cookiekeuze'],
    ],
  },
  statistieken: {
    label: 'Statistieken',
    tekst: 'Laten ons zien hoe bezoekers de website gebruiken, met Google Analytics en Microsoft Clarity.',
    cookies: [
      ['_ga', 'Google Analytics', 'herkent een terugkerende browser'],
      ['_ga_WGB40XGYLF', 'Google Analytics', 'herkent een terugkerende browser'],
      ['FPID', 'Google Analytics', 'herkent een terugkerende browser'],
      ['FPLC', 'Google Analytics', 'koppelt bezoeken binnen een dag'],
      ['_clck', 'Microsoft Clarity', 'herkent een terugkerende browser'],
      ['_clsk', 'Microsoft Clarity', 'bundelt paginabezoeken tot een sessie'],
      ['MUID', 'Microsoft', 'herkent een browser bij Microsoft'],
      ['MR', 'Microsoft, bing.com', 'ververst de Microsoft-ID'],
      ['SRM_B', 'Microsoft, bing.com', 'herkent de Microsoft-ID'],
      ['MR', 'Microsoft, clarity.ms', 'ververst de Microsoft-ID'],
      ['SM', 'Microsoft, clarity.ms', 'sessie van de Microsoft-ID'],
      ['ANONCHK', 'Microsoft, clarity.ms', 'controle van de Microsoft-ID'],
    ],
  },
  marketing: {
    label: 'Marketing',
    tekst: 'Meten welke advertenties op Google, Facebook en Instagram aanvragen opleveren.',
    cookies: [['_fbp', 'Meta', 'herkent een browser voor het meten van advertenties']],
  },
}

function Soort({ soort, children }: { soort: (typeof SOORTEN)[keyof typeof SOORTEN]; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-border py-4 last:border-b-0">
      <div className="flex items-center justify-between gap-4">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-[26px] items-center gap-3 text-left text-base font-bold text-primary">
          <ChevronDown aria-hidden="true" className={`h-4 w-4 flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
          {soort.label}
          <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-semibold">
            {soort.cookies.length}
            <span className="sr-only"> cookies</span>
          </span>
        </button>
        {children}
      </div>
      <p className="mt-2 pl-7 text-sm leading-relaxed text-muted">{soort.tekst}</p>
      {open && (
        <ul className="mt-3 space-y-1.5 pl-7 text-xs leading-relaxed text-muted">
          {soort.cookies.map(([naam, van, doel]) => (
            <li key={naam + van}>
              <span className="font-semibold text-primary">{naam}</span> ({van}): {doel}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Kijkt in de netwerktijdlijn van de browser of de Google-tag voor deze
// pagina al een page_view verstuurde zonder toestemming voor analytics
// (gcs G1x0, het vierde teken is analytics_storage). Niet gevonden of niet
// leesbaar: niets opnieuw sturen, liever een gemiste dan een dubbele.
function paginaweergaveAlAnoniemVerstuurd(): boolean {
  try {
    return performance.getEntriesByType('resource').some((r) => {
      if (!r.name.includes('/g/collect')) return false
      const u = new URL(r.name)
      const gcs = u.searchParams.get('gcs') ?? ''
      return u.searchParams.get('en') === 'page_view'
        && gcs.length === 4 && gcs[3] === '0'
        && u.searchParams.get('dl') === window.location.href
    })
  } catch {
    return false
  }
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [analyticsChecked, setAnalyticsChecked] = useState(false)
  const [marketingChecked, setMarketingChecked] = useState(false)
  const [tab, setTab] = useState<Tab>('details')
  const bannerRef = useRef<HTMLDivElement>(null)
  const vensterRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const stored = getStoredConsent()
    if (stored) {
      // Consent already given, apply it immediately on page load
      updateGoogleConsent(stored)
    } else {
      // No consent yet, show banner
      setVisible(true)
    }
  }, [])

  // Zolang de banner openstaat, bedekt hij de onderkant van het scherm. Met
  // scroll-padding-bottom ter hoogte van de banner schuift de browser een
  // element dat focus krijgt boven de banner in plaats van eronder (WCAG
  // 2.4.11, techniek C43). Gemeten 11 okt: op /voorstel-c vielen knoppen in de
  // hero met focus helemaal onder de banner.
  useEffect(() => {
    if (!visible) return
    const el = bannerRef.current
    if (!el) return
    const html = document.documentElement
    const zet = () => {
      html.style.scrollPaddingBottom = `${el.offsetHeight}px`
    }
    zet()
    const ro = new ResizeObserver(zet)
    ro.observe(el)
    return () => {
      ro.disconnect()
      html.style.scrollPaddingBottom = ''
    }
  }, [visible])

  // showModal houdt de focus in het venster en laat Escape terug naar de balk gaan.
  useEffect(() => {
    const venster = vensterRef.current
    if (!visible || !venster) return
    if (showPreferences && !venster.open) venster.showModal()
    if (!showPreferences && venster.open) venster.close()
  }, [showPreferences, visible])

  function openVenster() {
    setTab('details')
    setShowPreferences(true)
  }

  function handleChoice(choice: ConsentChoice) {
    if (!choice) return
    const hadAnalytics = hasAnalyticsConsent(getStoredConsent())
    storeConsent(choice)
    updateGoogleConsent(choice)
    // W-346 (12 okt 2026): de Google-tag in GTM vuurt pas met analytics_storage
    // (zoals bij Parrhesia). Bij een opgeslagen keuze gebeurt dat al bij het
    // laden; bij een nieuw akkoord in de banner op dit event. Dan is de eerste
    // hit van de sessie een gewone page_view met de vlaggen voor session_start
    // en first_visit. Voorheen ging die eerste page_view anoniem (G100) weg en
    // droeg geen enkele hit na het akkoord die vlaggen: op 11 okt 30 sessies,
    // 10 session_start en 2 first_visit. Alleen bij een overgang van geen naar
    // wel analytics, anders vuurt de Google-tag twee keer op dezelfde pagina.
    if (hasAnalyticsConsent(choice) && !hadAnalytics) {
      pushDataLayerEvent('toestemming_keuze')
    }
    // W-346 (9 okt 2026): de paginaweergave van deze pagina ging voor de keuze
    // als anoniem signaal weg. Zonder deze regel begint GA4 na het akkoord een
    // sessie zonder paginaweergave (landingspagina "(not set)"): 9 van 45
    // sessies in de week tot 9 okt. Alleen hier, bij de keuze in de banner,
    // niet bij een opgeslagen keuze; die wordt al voor GTM toegepast.
    // Alleen als die eerste paginaweergave aantoonbaar al anoniem weg is
    // (Codex, PR 125): kiest iemand binnen de wachttijd van wait_for_update,
    // dan stuurt de Google-tag hem zelf met toestemming en zou dit dubbel tellen.
    // Via de dataLayer en niet via gtag('event'): de Google-tag in GTM negeert
    // een losse gtag-aanroep (gemeten op stevin.ai, 9 okt). GTM-tag "GA4 Event -
    // page_view na akkoord" (webcontainer v11) stuurt hem als page_view.
    // Na de GTM-werkruimte "W-346 sessiestart na akkoord" gaat er voor de keuze
    // geen anonieme page_view meer weg, dus is deze voorwaarde dan altijd onwaar.
    // Blijft staan zolang de oude containerversie nog geserveerd kan worden.
    if (hasAnalyticsConsent(choice) && paginaweergaveAlAnoniemVerstuurd()) {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({ event: 'pageview_na_akkoord' })
    }
    setVisible(false)
    setShowPreferences(false)
  }

  function handleSavePreferences() {
    let choice: ConsentChoice = 'necessary'
    if (analyticsChecked && marketingChecked) choice = 'analytics_and_marketing'
    else if (analyticsChecked) choice = 'analytics'
    else if (marketingChecked) choice = 'marketing'
    handleChoice(choice)
  }

  if (!visible) return null

  // W-1110 en W-1111 (29 dec 2026, Koen: "Exact deze", met twee schermbeelden):
  // een balk met "Alles toestaan" en "Aanpassen", daarachter een venster met drie
  // tabbladen. Twee bewuste verschillen met het voorbeeld: de schuifjes staan
  // vooraf uit, want een vooraf aangezet vakje is geen toestemming (HvJ EU,
  // Planet49, C-673/17), en "Weigeren" staat als link op de eerste laag.
  const tekst = 'Met jouw toestemming gebruiken we cookies en delen we persoonsgegevens met Google, Microsoft en Meta om bezoek en advertentieresultaten te meten. Aanvragen en contactklikken melden we ook zonder toestemming aan Meta.'
  const link = 'font-bold text-primary underline-offset-2 hover:underline'
  return (
    <>
      <div ref={bannerRef} className={`fixed bottom-0 left-0 right-0 z-[60] ${showPreferences ? 'invisible' : ''}`}>
        <div className="max-h-[100dvh] overflow-y-auto rounded-t-2xl bg-white shadow-[0_-8px_40px_rgba(10,22,40,0.25)]">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pb-4 pt-3.5 md:flex-row md:items-center md:gap-8 md:px-8 lg:gap-12 lg:py-6">
            <Logo variant="primary" width={150} height={24} className="hidden w-[150px] flex-shrink-0 lg:block" />
            <div className="min-w-0 flex-1">
              <h3 className="mb-0.5 text-sm font-bold text-primary md:mb-1.5 md:text-base">
                Deze website maakt gebruik van cookies
              </h3>
              <p className="text-xs leading-snug text-muted md:text-sm md:leading-relaxed">{tekst}</p>
              <div className="mt-2 flex gap-6 text-xs md:mt-3 md:text-sm">
                <button type="button" onClick={openVenster} className={`inline-flex items-center gap-1 ${link}`}>
                  Details tonen
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => handleChoice('necessary')} className={link}>
                  Weigeren
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 md:w-72 md:flex-shrink-0 lg:w-60 lg:grid-cols-1 lg:gap-2.5">
              <button
                type="button"
                onClick={() => handleChoice('all')}
                className="w-full rounded-md border-2 border-accent bg-accent px-2 py-2.5 text-[15px] font-bold text-primary transition-opacity hover:opacity-90 lg:text-base"
              >
                Alles toestaan
              </button>
              <button
                type="button"
                onClick={openVenster}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border-2 border-primary bg-white px-2 py-2.5 text-[15px] font-bold text-primary transition-colors hover:bg-surface lg:text-base"
              >
                Aanpassen
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={vensterRef}
        aria-label="Cookie-instellingen"
        onClose={() => setShowPreferences(false)}
        className="m-auto h-[min(580px,calc(100dvh-24px))] w-[min(735px,calc(100vw-24px))] max-w-none overflow-hidden rounded-xl bg-white p-0 text-primary shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center border-b border-border px-5 py-3 sm:py-5 [@media(max-height:480px)]:hidden">
            <Logo variant="primary" width={130} height={21} className="w-[130px]" />
          </div>
          <div role="tablist" aria-label="Cookie-instellingen" className="grid flex-shrink-0 grid-cols-3 border-b border-border">
            {TABS.map(({ id, label }, i) => (
              <button
                key={id}
                id={`cookie-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={tab === id}
                aria-controls="cookie-paneel"
                tabIndex={tab === id ? 0 : -1}
                autoFocus={id === 'details'}
                onClick={() => setTab(id)}
                onKeyDown={(e) => {
                  const stap = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? 2 : 0
                  if (!stap) return
                  const volgende = TABS[(i + stap) % 3].id
                  setTab(volgende)
                  document.getElementById(`cookie-tab-${volgende}`)?.focus()
                }}
                className={`-mb-px border-b-[3px] px-1 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent ${tab === id ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-primary'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div id="cookie-paneel" role="tabpanel" aria-labelledby={`cookie-tab-${tab}`} className="min-h-0 flex-1 overflow-y-auto px-5">
            {tab === 'toestemming' && (
              <div className="py-5">
                <h3 className="mb-2 text-base font-bold">Deze website maakt gebruik van cookies</h3>
                <p className="text-sm leading-relaxed text-muted">{tekst}</p>
              </div>
            )}
            {tab === 'details' && (
              <>
                <Soort soort={SOORTEN.noodzakelijk}>
                  <span className="flex-shrink-0 text-xs font-semibold text-muted">Altijd aan</span>
                </Soort>
                <Soort soort={SOORTEN.statistieken}>
                  <Toggle label="Statistieken" checked={analyticsChecked} onChange={setAnalyticsChecked} />
                </Soort>
                <Soort soort={SOORTEN.marketing}>
                  <Toggle label="Marketing" checked={marketingChecked} onChange={setMarketingChecked} />
                </Soort>
              </>
            )}
            {tab === 'over' && (
              <div className="space-y-3 py-5 text-sm leading-relaxed text-muted">
                <p>Cookies zijn kleine tekstbestanden die een website in je browser bewaart. Noodzakelijke cookies mogen we altijd plaatsen. Voor de andere vragen we je toestemming.</p>
                <p>Je kunt je keuze altijd wijzigen of intrekken via Cookies onderaan de website.</p>
                <p>
                  Wie we zijn, hoe je ons bereikt en wat we met je gegevens doen, lees je in onze{' '}
                  <a href="https://stevin.ai/privacy" className="font-medium text-primary underline underline-offset-2">privacyverklaring</a>.
                </p>
              </div>
            )}
          </div>
          <div className="grid flex-shrink-0 grid-cols-2 gap-2 border-t border-border p-3 sm:flex sm:justify-end sm:px-5">
            <button
              type="button"
              onClick={handleSavePreferences}
              className="rounded-md border-2 border-primary bg-white px-2 py-2.5 text-[15px] font-bold text-primary transition-colors hover:bg-surface sm:w-56 sm:text-base"
            >
              Selectie toestaan
            </button>
            <button
              type="button"
              onClick={() => handleChoice('all')}
              className="rounded-md border-2 border-accent bg-accent px-2 py-2.5 text-[15px] font-bold text-primary transition-opacity hover:opacity-90 sm:w-56 sm:text-base"
            >
              Alles toestaan
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

/**
 * Small button for footer to re-open consent preferences.
 * Import and place in the footer.
 */
export function ConsentSettingsButton() {
  function reopenBanner() {
    localStorage.removeItem('stevin_consent')
    window.location.reload()
  }

  return (
    <button
      onClick={reopenBanner}
      className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
    >
      Cookies
    </button>
  )
}
