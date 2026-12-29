'use client'

import { useState, useEffect, useRef } from 'react'
import { getStoredConsent, storeConsent, updateGoogleConsent, hasAnalyticsConsent, type ConsentChoice } from '@/lib/consent'
import Logo from '@/components/Logo'
import { pushDataLayerEvent } from '@/lib/datalayer'

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer flex-shrink-0">
      <span aria-hidden="true" className="w-6 text-right text-xs font-semibold text-primary">{checked ? 'Aan' : 'Uit'}</span>
      <input
        type="checkbox"
        role="switch"
        aria-label={label}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <div className="relative w-10 h-[22px] bg-slate-500 rounded-full peer peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-checked:bg-accent transition-colors after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-[18px]" />
    </label>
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
  const bannerRef = useRef<HTMLDivElement>(null)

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

  // W-1110 (29 dec 2026, Koen: "Gaan we gewoon nabouwen"): brede witte balk
  // tegen de onderrand met het logo links en de knoppen gestapeld rechts. Koens
  // keuze (29 dec 2026): "Alles toestaan / aanpassen" als knoppen. "Alles weigeren"
  // staat ertussen, gelijk aan "Alles toestaan" in kleur, maat en letter: dat vraagt
  // de Autoriteit Persoonsgegevens (Codex op PR 410). Een link in de tekst mag niet.
  return (
    <div ref={bannerRef} className="fixed bottom-0 left-0 right-0 z-[60]">
      <div className="max-h-[100dvh] overflow-y-auto rounded-t-2xl bg-white shadow-[0_-8px_40px_rgba(10,22,40,0.25)]">
        {!showPreferences ? (
          /* Main banner */
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pb-4 pt-3.5 md:flex-row md:items-center md:gap-8 md:px-8 lg:gap-10 lg:py-7">
            <Logo variant="primary" width={150} height={24} className="hidden w-[150px] flex-shrink-0 lg:block" />
            <div className="min-w-0 flex-1">
              <h3 className="mb-0.5 text-sm font-bold text-primary md:mb-1 md:text-base">
                Deze website gebruikt cookies
              </h3>
              <p className="text-xs leading-snug text-muted md:text-sm md:leading-relaxed">
                Met jouw toestemming gebruiken we cookies en delen we persoonsgegevens met Google, Microsoft en Meta om bezoek en advertentieresultaten te meten. Aanvragen en contactklikken melden we ook zonder toestemming aan Meta.{' '}
                <a href="https://stevin.ai/privacy" className="font-medium text-primary underline underline-offset-2">
                  Privacyverklaring
                </a>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 md:w-72 md:flex-shrink-0 lg:w-64 lg:grid-cols-1 lg:gap-2.5">
              <button
                onClick={() => handleChoice('all')}
                className="w-full rounded-lg border-2 border-accent bg-accent px-2 py-2.5 text-[15px] font-bold lg:px-6 lg:py-3 lg:text-base text-primary transition-opacity hover:opacity-90"
              >
                Alles toestaan
              </button>
              <button
                onClick={() => handleChoice('necessary')}
                className="w-full rounded-lg border-2 border-accent bg-accent px-2 py-2.5 text-[15px] font-bold lg:px-6 lg:py-3 lg:text-base text-primary transition-opacity hover:opacity-90"
              >
                Alles weigeren
              </button>
              <button
                onClick={() => setShowPreferences(true)}
                className="col-span-2 w-full rounded-lg border-2 border-primary bg-white px-6 py-1.5 text-[15px] lg:col-span-1 lg:py-3 lg:text-base font-bold text-primary transition-colors hover:border-primary"
              >
                Aanpassen
              </button>
            </div>
          </div>
        ) : (
          /* Preferences panel */
          <div className="mx-auto max-w-2xl p-5 sm:p-8">
            <h3 className="text-base font-bold text-primary mb-4">
              Cookie-instellingen
            </h3>
            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
              {/* Noodzakelijk, altijd aan */}
              <div className="flex items-start justify-between gap-4 p-3 sm:p-4 rounded-xl bg-surface">
                <div>
                  <p className="text-sm font-semibold text-primary">Noodzakelijk</p>
                  <p className="text-xs text-muted mt-0.5">Vereist voor de werking van de website.</p>
                </div>
                <span className="text-xs font-medium text-muted bg-white px-2.5 py-1 rounded-full border border-border flex-shrink-0">Altijd aan</span>
              </div>

              {/* Statistieken: analytics_storage */}
              <div className="flex items-start justify-between gap-4 p-3 sm:p-4 rounded-xl bg-surface">
                <div>
                  <p className="text-sm font-semibold text-primary">Statistieken</p>
                  <p className="text-xs text-muted mt-0.5">Helpt ons begrijpen hoe bezoekers de site gebruiken (Google Analytics, Microsoft Clarity).</p>
                </div>
                <Toggle label="Statistieken" checked={analyticsChecked} onChange={setAnalyticsChecked} />
              </div>

              {/* Marketing: ad_storage, ad_user_data, ad_personalization */}
              <div className="flex items-start justify-between gap-4 p-3 sm:p-4 rounded-xl bg-surface">
                <div>
                  <p className="text-sm font-semibold text-primary">Marketing</p>
                  <p className="text-xs text-muted mt-0.5">Campagne- en conversiemeting (Google Ads, Meta). Nodig om leadkwaliteit en campagne-effectiviteit te meten.</p>
                </div>
                <Toggle label="Marketing" checked={marketingChecked} onChange={setMarketingChecked} />
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                onClick={handleSavePreferences}
                className="w-full rounded-lg border-2 border-primary bg-white px-6 py-3 text-base font-bold text-primary transition-colors hover:bg-surface"
              >
                Selectie toestaan
              </button>
              <button
                onClick={() => handleChoice('all')}
                className="w-full rounded-lg border-2 border-accent bg-accent px-6 py-3 text-base font-bold text-primary transition-opacity hover:opacity-90"
              >
                Alles toestaan
              </button>
            </div>
            <button
              onClick={() => setShowPreferences(false)}
              className="mt-3 w-full py-1 text-center text-sm font-medium text-muted underline underline-offset-2 hover:text-primary"
            >
              Terug
            </button>
          </div>
        )}
      </div>
    </div>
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
