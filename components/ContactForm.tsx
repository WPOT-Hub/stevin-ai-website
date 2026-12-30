'use client'

import { useRef, useState, useEffect } from 'react'
import { generateEventId, getLeadContext, pushConversionEvent, rememberInteraction } from '@/lib/tracking'
import { pushDataLayerEvent } from '@/lib/datalayer'
import { WHATSAPP_TOESTEMMING_TEKST, whatsappToestemmingVeld } from '@/lib/whatsappToestemming'

// Alle stevin.ai-formulieren lopen via het eigen Hub-endpoint zodat elke lead op
// een plek binnenkomt: Slack + Supabase + mail naar Koen + bevestiging aan de
// aanvrager. Vervangt de eerdere FormSubmit-koppeling (die alleen mailde en
// niets opsloeg).
const HUB_ENDPOINT = 'https://hub.stevin.ai/api/demo-request'

type ContactFormProps = {
  nextUrl?: string
  subject?: string
  /** Knoptekst. Standaard "Verstuur bericht", zodat de andere vier pagina's
   *  die dit formulier gebruiken niet veranderen. */
  submitLabel?: string
  /** Label en tip boven het tekstvak. */
  messageLabel?: string
  messagePlaceholder?: string
  /** Extra veld voor de website. Aan op /contact: met een domein kunnen we de
   *  registercheck en de meetcheck vooraf draaien. Niet verplicht (W-919): de
   *  pagina belooft "Je naam en mailadres zijn genoeg", en het veld hield wie
   *  geen site heeft of hem niet wil geven tegen. */
  websiteField?: boolean
  /** W-671: een verplichte keuze boven het tekstvak, om aanvragen te kunnen
   *  kwalificeren. De gekozen optie gaat bovenaan het bericht naar de Hub,
   *  net als het websiteveld; het tekstvak wordt dan optioneel. */
  keuzes?: string[]
  keuzeLabel?: string
  /** W-671: bedrijf en telefoonnummer verplicht, om een aanvraag te kunnen
   *  kwalificeren en terug te bellen. Standaard uit, zodat de andere pagina's
   *  met dit formulier niet veranderen. */
  bedrijfEnTelefoonVerplicht?: boolean
  /** Kort formulier in de kop van een landingspagina: naam en e-mail verplicht,
   *  telefoon en (met websiteField) website mogen leeg. Geen bedrijf en bericht.
   *  Velden van 16px, anders zoomt een iPhone in bij het aantikken. */
  kort?: boolean
  /** Een vraag met aantikbare keuzes bovenaan, meer tegelijk mag en niets ook.
   *  Gaat net als `keuzes` als regel in het bericht naar de Hub. */
  hulp?: { vraag: string; opties: string[]; aan?: string[] }
  /** Regel onder de knop: wat er na het versturen gebeurt. */
  daarna?: string
  /** Tekst in het bedankscherm. */
  doneTitle?: string
  doneBody?: string
}

export default function ContactForm({
  subject,
  submitLabel = 'Verstuur bericht',
  messageLabel = 'Waar kunnen we je mee helpen?',
  messagePlaceholder = 'Vertel kort wat je wilt bereiken...',
  websiteField = false,
  keuzes,
  keuzeLabel = 'Wat wil je?',
  bedrijfEnTelefoonVerplicht = false,
  kort = false,
  hulp,
  daarna,
  doneTitle = 'Bedankt voor je bericht',
  doneBody = 'We nemen zo snel mogelijk contact met je op.',
}: ContactFormProps = {}) {
  const formRef = useRef<HTMLFormElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const formStarted = useRef(false)
  const bedanktRef = useRef<HTMLDivElement>(null)
  const foutRef = useRef<HTMLParagraphElement>(null)

  // Het formulier klapt in na versturen: zonder dit verdwijnt het bedankblok op een
  // telefoon achter de vaste kopbalk. Focus erbij, zodat een schermlezer het voorleest.
  useEffect(() => {
    if (!submitted) return
    bedanktRef.current?.focus({ preventScroll: true })
    bedanktRef.current?.scrollIntoView({ block: 'center' })
  }, [submitted])

  // W-1111: een foutmelding achter de cookiebanner of buiten beeld ziet niemand.
  useEffect(() => {
    if (error) foutRef.current?.scrollIntoView({ block: 'center' })
  }, [error])

  useEffect(() => {
    // Backwards-compat: oude FormSubmit-redirect kwam terug met ?verzonden=1.
    const params = new URLSearchParams(window.location.search)
    if (params.get('verzonden') === '1') {
      setSubmitted(true)
      try {
        window.clarity?.('set', 'form_submit', 'contact')
      } catch {
        /* clarity optioneel */
      }
    }
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!formRef.current || loading) return
    setLoading(true)
    setError(false)

    const data = new FormData(formRef.current)
    const email = (data.get('email') as string) ?? ''
    const phone = (data.get('phone') as string) ?? ''
    const name = (data.get('name') as string) ?? ''
    const company = (data.get('company') as string) ?? ''
    const website = (data.get('website') as string) ?? ''
    const rawMessage = (data.get('message') as string) ?? ''
    // Het Hub-endpoint kent geen website-veld. In plaats van daar een migratie
    // voor te doen zetten we het bovenaan het bericht, zodat het in Slack en in
    // de mail direct zichtbaar is.
    const keuze = ((data.get('keuze') as string) ?? '').trim()
    const hulpBij = data.getAll('hulp').join(', ')
    const message = [
      website.trim() ? `Website: ${website.trim()}` : '',
      keuze ? `Keuze: ${keuze}` : '',
      hulpBij ? `Hulp bij: ${hulpBij}` : '',
      rawMessage,
    ]
      .filter(Boolean)
      .join('\n\n')
    const honey = (data.get('_honey') as string) ?? ''
    // Bron = het meegegeven subject-label (bv. "Agency Scan aanvraag"), of
    // anders de pagina waar het formulier staat (locale-prefix eraf), zodat je
    // in Slack/mail ziet waar de lead vandaan komt.
    const path = window.location.pathname.replace(/^\/(nl|en)(?=\/|$)/, '')
    const source = subject?.trim() || path.replace(/^\//, '') || 'contact'
    const eventId = generateEventId()
    const context = getLeadContext({
      event_id: eventId,
      form_id: 'contact',
      form_source: source,
    })

    // De Hub geeft ook bij geweigerde spam een 200, zodat een bot niets leert, maar dan
    // zonder `duplicate`. Alleen een aanvraag die echt verwerkt is telt als conversie.
    let opgeslagen = false
    try {
      const res = await fetch(HUB_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, email, company, phone, message, source, _honey: honey, context,
          ...whatsappToestemmingVeld(phone),
        }),
      })
      if (!res.ok) throw new Error('http ' + res.status)
      const antwoord: unknown = await res.json().catch(() => null)
      opgeslagen = typeof antwoord === 'object' && antwoord !== null && 'duplicate' in antwoord
    } catch {
      setLoading(false)
      setError(true)
      return
    }

    // Tracking pas na een geslaagde inzending, zodat generate_lead echt telt.
    const [firstName, ...rest] = name.trim().split(' ')
    const lastName = rest.join(' ')
    if (opgeslagen) {
      try {
        await pushConversionEvent('generate_lead', {
          email,
          ...(phone ? { phone } : {}),
          ...(firstName ? { firstName } : {}),
          ...(lastName ? { lastName } : {}),
        }, {
          event_id: eventId,
          form: 'contact',
          source,
        })
        rememberInteraction('form_submit', { label: source, page_path: window.location.pathname, placement: 'contact_form' })
      } catch {
        /* tracking mag de flow niet blokkeren */
      }
    }
    try {
      window.clarity?.('set', 'form_submit', 'contact')
    } catch {
      /* clarity optioneel */
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div ref={bedanktRef} tabIndex={-1} className="scroll-mt-28 rounded-2xl border border-border bg-white p-8 sm:p-12 text-center outline-none">
        <div className="text-4xl mb-4">✓</div>
        <h3 className="h-sub text-primary">{doneTitle}</h3>
        <p className="mt-2 text-muted">{doneBody}</p>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onFocusCapture={() => {
        if (formStarted.current) return
        formStarted.current = true
        rememberInteraction('form_start', {
          label: subject || 'contact',
          page_path: window.location.pathname,
          placement: 'contact_form',
        })
        pushDataLayerEvent('form_start', {
          form: 'contact',
          page_path: window.location.pathname,
        })
      }}
      className={kort ? '[&_input]:text-base' : 'rounded-2xl border border-border bg-white p-8 sm:p-12'}
    >
      {/* Honeypot: verborgen veld dat een mens nooit invult (bot-filter op de Hub). */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />
      {hulp && (
        <fieldset className="m-0 mb-5 border-0 p-0">
          <legend className="mb-2 p-0 text-sm font-medium text-primary">{hulp.vraag}</legend>
          <div className="flex flex-wrap gap-2">
            {hulp.opties.map((o) => (
              <label key={o} className="cursor-pointer">
                <input type="checkbox" name="hulp" value={o} defaultChecked={hulp.aan?.includes(o)} className="peer sr-only" />
                <span className="flex min-h-[44px] items-center rounded-xl border border-border px-4 text-[15px] font-medium text-primary transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2">
                  {o}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className={`grid grid-cols-1 ${kort ? 'gap-4' : 'sm:grid-cols-2 gap-6'}`}>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
            {kort ? 'Naam (verplicht)' : 'Naam'}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
            placeholder="Je naam"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">
            {kort ? 'E-mailadres (verplicht)' : 'E-mailadres'}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
            placeholder="je@bedrijf.nl"
          />
        </div>
        {!kort && (
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-primary mb-2">
            Bedrijf
          </label>
          <input
            id="company"
            name="company"
            type="text"
            required={bedrijfEnTelefoonVerplicht}
            className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
            placeholder="Je bedrijfsnaam"
          />
        </div>
        )}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
            {kort ? 'Telefoonnummer (mag leeg blijven)' : 'Telefoonnummer'}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required={bedrijfEnTelefoonVerplicht}
            minLength={bedrijfEnTelefoonVerplicht ? 8 : undefined}
            className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
            placeholder="+31 6 12345678"
            aria-describedby="contact-whatsapp-hulp"
          />
          <p id="contact-whatsapp-hulp" className="mt-1 text-[12px] leading-snug text-muted">
            {/* De reden staat los van de toestemmingstekst: die bewaart de Hub letterlijk als bewijs. */}
            {kort ? 'Dan kunnen we sneller overleggen. ' : ''}
            {WHATSAPP_TOESTEMMING_TEKST}
          </p>
        </div>
      </div>
      {websiteField && (
        <div className={kort ? 'mt-4' : 'mt-6'}>
          <label htmlFor="website" className="block text-sm font-medium text-primary mb-2">
            {kort ? 'Website (mag leeg blijven)' : 'Website'}
          </label>
          <input
            id="website"
            name="website"
            type="text"
            inputMode="url"
            className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
            placeholder="jebedrijf.nl"
          />
        </div>
      )}
      {keuzes && keuzes.length > 0 && (
        <div className="mt-6">
          <label htmlFor="keuze" className="block text-sm font-medium text-primary mb-2">
            {keuzeLabel}
          </label>
          {/* W-671: een keuzelijst in plaats van tegels, die namen te veel ruimte (Koen, 26 okt). */}
          <select
            id="keuze"
            name="keuze"
            required
            defaultValue=""
            className="w-full px-4 py-3 border border-border rounded-xl text-sm text-primary invalid:text-muted bg-white focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors"
          >
            <option value="" disabled>
              Maak een keuze
            </option>
            {keuzes.map((k) => (
              <option key={k} value={k} className="text-primary">
                {k}
              </option>
            ))}
          </select>
        </div>
      )}
      {!kort && (
      <div className="mt-6">
        <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">
          {messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          // In diagnosemodus is het bericht optioneel: bedrijfsnaam en website
          // zijn genoeg om te beginnen, en elk verplicht veld kost inzendingen.
          required={!websiteField && !(keuzes && keuzes.length > 0)}
          className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-colors resize-none"
          placeholder={messagePlaceholder}
        />
      </div>
      )}
      <button
        type="submit"
        disabled={loading}
        className={`mt-6 w-full ${kort ? '' : 'sm:w-auto'} px-8 py-3.5 text-base font-semibold text-white bg-accent rounded-xl hover:bg-accent-dark transition-colors disabled:opacity-60`}
      >
        {loading ? 'Verzenden...' : submitLabel}
      </button>
      {daarna && <p className="m-0 mt-3 text-[14px] leading-[1.5] text-[#5A6A85]">{daarna}</p>}
      {error && (
        <p ref={foutRef} role="alert" className="mt-4 scroll-mt-28 text-sm text-red-600">
          Er ging iets mis bij het verzenden. Mail ons gerust direct op{' '}
          <a href="mailto:info@stevin.ai" className="underline">info@stevin.ai</a>.
        </p>
      )}
    </form>
  )
}
