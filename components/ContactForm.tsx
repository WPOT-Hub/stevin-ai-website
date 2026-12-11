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
  doneTitle = 'Bedankt voor je bericht',
  doneBody = 'We nemen zo snel mogelijk contact met je op.',
}: ContactFormProps = {}) {
  const formRef = useRef<HTMLFormElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const formStarted = useRef(false)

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
    const message = [website.trim() ? `Website: ${website.trim()}` : '', keuze ? `Keuze: ${keuze}` : '', rawMessage]
      .filter(Boolean)
      .join('\n\n')
    const honey = (data.get('_honey') as string) ?? ''
    // Bron = het meegegeven subject-label (bv. "Agency Scan aanvraag"), of
    // anders de pagina waar het formulier staat (locale-prefix eraf), zodat je
    // in Slack/mail ziet waar de lead vandaan komt.
    const path = window.location.pathname.replace(/^\/(nl|en)(?=\/|$)/, '')
    const source = subject?.trim() || path.replace(/^\//, '') || 'contact'
    const eventId = generateEventId()
    let echteLead = false
    const context = getLeadContext({
      event_id: eventId,
      form_id: 'contact',
      form_source: source,
    })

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
      // W-506 (8 okt 2026): de Hub antwoordt bij geweigerde spam bewust met
      // 200 {ok:true} zodat de bot niet leert dat hij herkend is. Daardoor las
      // dit formulier elke geweigerde spam als een geslaagde inzending en
      // vuurde het alsnog generate_lead, een key event in GA4. Hoe beter het
      // spamfilter werkte, hoe onzichtbaarder die vervuiling, want Koen zag de
      // lead dan juist niet.
      //
      // Een echte lead krijgt `id` terug, of `duplicate: true` als het adres al
      // bekend is (ook een echte lead: de Hub stuurt dan wel een melding). Een
      // geweigerde inzending krijgt geen van beide. Alleen dan meten we.
      const antwoord = (await res.json().catch(() => ({}))) as { id?: string | null; duplicate?: boolean }
      echteLead = antwoord.id != null || antwoord.duplicate === true
    } catch {
      setLoading(false)
      setError(true)
      return
    }

    // Tracking pas na een geslaagde inzending die de Hub ook echt heeft
    // opgeslagen, zodat generate_lead echt telt.
    if (!echteLead) {
      setSubmitted(true)
      return
    }
    const [firstName, ...rest] = name.trim().split(' ')
    const lastName = rest.join(' ')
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
    try {
      window.clarity?.('set', 'form_submit', 'contact')
    } catch {
      /* clarity optioneel */
    }

    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-white p-8 sm:p-12 text-center">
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
      className="rounded-2xl border border-border bg-white p-8 sm:p-12"
    >
      {/* Honeypot: verborgen veld dat een mens nooit invult (bot-filter op de Hub). */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
            Naam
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
            E-mailadres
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
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
            Telefoonnummer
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
            {WHATSAPP_TOESTEMMING_TEKST}
          </p>
        </div>
      </div>
      {websiteField && (
        <div className="mt-6">
          <label htmlFor="website" className="block text-sm font-medium text-primary mb-2">
            Website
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
      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-white bg-accent rounded-xl hover:bg-accent-dark transition-colors disabled:opacity-60"
      >
        {loading ? 'Verzenden...' : submitLabel}
      </button>
      {error && (
        <p className="mt-4 text-sm text-red-600">
          Er ging iets mis bij het verzenden. Mail ons gerust direct op{' '}
          <a href="mailto:info@stevin.ai" className="underline">info@stevin.ai</a>.
        </p>
      )}
    </form>
  )
}
