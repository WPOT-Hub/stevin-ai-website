import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const isEn = locale === 'en'
  return {
    title: isEn ? 'Terms of Service' : 'Algemene Voorwaarden',
    description: isEn
      ? 'Terms of service for Stevin.AI: the conditions under which we provide our AI platform.'
      : 'Algemene voorwaarden van Stevin.AI: onder welke voorwaarden wij ons AI-platform leveren.',
    // W-078: zonder openGraph erfde deze pagina de og:title van de homepage.
    openGraph: {
      // De layout-template geldt niet voor openGraph.title, dus hier blijft
      // de merknaam staan (Codex-review PR 95).
      title: isEn ? 'Terms of Service | Stevin.AI' : 'Algemene Voorwaarden | Stevin.AI',
      description: isEn
        ? 'Terms of service for Stevin.AI: the conditions under which we provide our AI platform.'
        : 'Algemene voorwaarden van Stevin.AI: onder welke voorwaarden wij ons AI-platform leveren.',
    },
    alternates: {
      // W-443: echte EN-tekst, dus per taal een eigen canonical; en de
      // hreflang nl wees naar /nl/terms, een 307 die niet bestaat als pagina.
      canonical: isEn ? 'https://stevin.ai/en/terms' : 'https://stevin.ai/terms',
      languages: {
        'nl-NL': 'https://stevin.ai/terms',
        en: 'https://stevin.ai/en/terms',
        'x-default': 'https://stevin.ai/terms',
      },
    },
  }
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const isEn = locale === 'en'
  const lastUpdated = isEn ? '25 December 2026' : '25 december 2026'

  return (
    <main className="bg-surface text-primary">
      <div className="mx-auto max-w-3xl px-6 py-16">
      <header className="mb-10">
        <h1 className="text-3xl font-semibold tracking-tight">
          {isEn ? 'Terms of Service' : 'Algemene Voorwaarden'}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {isEn ? `Last updated: ${lastUpdated}` : `Laatst bijgewerkt: ${lastUpdated}`}
        </p>
      </header>

      {isEn ? <TermsEnglish /> : <TermsDutch />}

      <footer className="mt-16 border-t border-border pt-8 text-xs text-muted space-y-2">
        <p>
          {isEn ? (
            <>
              Stevin.AI is the trade name of <strong>Stevin.AI B.V.</strong>, registered
              with the Dutch Chamber of Commerce (KvK) under number <strong>42138941</strong>,
              with its registered seat in <strong>Breda, the Netherlands</strong>, VAT number <strong>NL869893610B01</strong>.
            </>
          ) : (
            <>
              Stevin.AI is de handelsnaam van <strong>Stevin.AI B.V.</strong>, ingeschreven
              bij de Kamer van Koophandel onder nummer <strong>42138941</strong>, statutair
              gevestigd te <strong>Breda</strong>, btw-nummer <strong>NL869893610B01</strong>.
            </>
          )}
        </p>
        <p>
          {isEn ? 'Contact: ' : 'Contact: '}
          <a href="mailto:legal@stevin.ai" className="underline">legal@stevin.ai</a>
        </p>
      </footer>
      </div>
    </main>
  )
}

function TermsDutch() {
  return (
    <article className="prose prose-neutral max-w-none space-y-6 text-sm leading-relaxed">
      <section>
        <h2 className="text-xl font-semibold">1. Wie zijn wij</h2>
        <p>
          Stevin.AI (&quot;Stevin&quot;, &quot;wij&quot;, &quot;ons&quot;) is een agentic agency: een bureau met een eigen platform.
          Achter Stevin staat Stevin.AI B.V., gevestigd in Breda, Nederland (KvK 42138941).
          Wij halen klanten voor je binnen en bouwen agents die werk daaromheen doen, van
          het eerste contact tot de opvolging. Wat we voor jou doen, staat in de
          opdrachtbevestiging.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">2. Toepasselijkheid</h2>
        <p>
          Deze algemene voorwaarden gelden voor elk gebruik van het Stevin-platform,
          inclusief de website stevin.ai, het klantportaal (app.stevin.ai), de Stevin
          Hub backend (hub.stevin.ai), het Stevin Desk consultant-dashboard
          (desk.stevin.ai en crm.stevin.ai) en bijbehorende API&apos;s, Slack-integraties
          en bots. De opsomming is een toelichting en geen beperking: de voorwaarden
          gelden voor het platform als geheel, ook voor onderdelen die later worden
          toegevoegd of onder een ander adres bereikbaar zijn. Door het platform te
          gebruiken accepteer je deze voorwaarden.
        </p>
        <p className="mt-3">
          Deze versie geldt voor overeenkomsten vanaf 25 december 2026. Gaf je eerder
          akkoord, dan blijft de versie gelden die je toen accepteerde, tot wij een
          wijziging aankondigen volgens artikel 12.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">3. Wat Stevin doet (en niet doet)</h2>
        <p>
          Stevin levert twee dingen, en het verschil bepaalt wie waarvoor
          verantwoordelijk is.
        </p>
        <p>
          <strong>Het platform</strong> signaleert en adviseert op basis van gekoppelde
          marketingdata. Het leest mee en wijzigt niets in je accounts, tenzij dat in de
          opdrachtbevestiging is afgesproken.
        </p>
        <p>
          <strong>Beheer en agents</strong>, als je dat bij ons afneemt, betekent dat wij in
          jouw opdracht werk doen in je accounts en systemen: campagnes, budgetten,
          zoekwoorden, advertenties, meting en opvolging. Dat doen onze mensen en onze
          geautomatiseerde systemen, waaronder AI-agents. In de opdrachtbevestiging staat in
          welke accounts, wat voor werk, hoe zelfstandig en binnen welke grenzen. Daarbuiten
          handelen wij niet. Willen we daar iets aan veranderen, dan doen we dat pas als jij
          het per mail of bericht bevestigt. Je blijft eigenaar van de accounts en kunt onze
          toegang op elk moment intrekken.
        </p>
        <p>
          <strong>Jouw akkoord per keer.</strong> Zolang de opdrachtbevestiging niets anders
          zegt, vragen wij per keer je akkoord voordat we een budget verhogen boven de
          afgesproken grens, namens jou publiceren of versturen, gegevens verwijderen, je
          facturatie wijzigen of een verplichting namens jou aangaan.
        </p>
        <p>
          <strong>Vastlegging.</strong> Van elke wijziging in je accounts leggen wij vast wat
          er is gedaan, wanneer, op welke grond en door wie of wat. Dat krijg je op verzoek
          te zien.
        </p>
        <p>
          <strong>Advertentiebudget.</strong> Je advertentiebudget betaal je
          rechtstreeks aan het advertentieplatform, niet aan ons, en wij rekenen daar
          geen opslag over. Het budget en een dagmaximum spreken we vooraf af en
          leggen we schriftelijk vast. Binnen die grenzen verdelen en sturen wij bij, daarbuiten
          alleen met jouw akkoord.
          Kosten die het platform in rekening brengt blijven voor jouw rekening, ook
          bij klikfraude, een geschorst account of een tariefwijziging van het
          platform, tenzij die kosten het gevolg zijn van opzet of bewuste
          roekeloosheid van ons.
        </p>
        <p>
          <strong>Wat we wel en niet beloven.</strong> We spannen ons in om je
          resultaten te verbeteren, maar we garanderen geen aantal aanvragen, geen
          kosten per aanvraag, geen omzet, geen positie in zoekresultaten en geen
          goedkeuring van advertenties door het platform. Die uitkomsten hangen mede
          af van je markt, je aanbod, je eigen opvolging, en van beslissingen van
          derden zoals Google en Meta waar wij geen zeggenschap over hebben.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">4. Account en toegang</h2>
        <p>
          Je bent verantwoordelijk voor het beveiligen van je login-gegevens. Stevin
          ondersteunt SSO via Google en magic-link login. Tokens van gekoppelde
          platforms (Google Ads, Meta, GA4, Search Console, etc.) worden encrypted
          opgeslagen en alleen gebruikt voor data-sync ten behoeve van jouw
          rapportage. Wij delen tokens niet met derden buiten de beschreven
          platform-API&apos;s.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">5. Tarieven en facturatie</h2>
        <p>
          Tarieven en betaalvoorwaarden worden vastgelegd in een aparte
          dienstverleningsovereenkomst per klant. Bij gebrek aan specifieke afspraken
          geldt: facturatie maandelijks vooraf, betalingstermijn 14 dagen. Alle
          genoemde bedragen zijn exclusief btw. Je advertentiebudget staat nooit op
          onze factuur, dat betaal je rechtstreeks aan het advertentieplatform.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">6. Beschikbaarheid en SLA</h2>
        <p>
          Wij streven naar 99,5% beschikbaarheid van het platform op maandbasis,
          gemeten over de Stevin Hub backend. Geplande onderhouds-windows worden
          minimaal 48 uur vooraf aangekondigd. Bij langdurige uitval krijgt de
          consultant een melding via Slack en/of e-mail.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">7. Gegevensverwerking</h2>
        <p>
          Stevin verwerkt persoonsgegevens en marketingdata van jouw klanten
          uitsluitend voor zover noodzakelijk voor het leveren van de dienst.
          Details staan in onze{' '}
          <a href="/privacy" className="underline">privacyverklaring</a>. Voor
          klantopdrachten geldt een verwerkersovereenkomst (DPA) tussen jou en Stevin.AI B.V.,
          beschikbaar op verzoek.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">8. AI-gegenereerde output</h2>
        <p>
          Adviezen, signalen, briefings en rapportages binnen Stevin worden
          (mede)gegenereerd door AI-modellen van externe AI-leveranciers (zie
          Bijlage 1 bij de verwerkersovereenkomst). Output is geen vervanging voor professioneel marketing-oordeel.
          AI kan fouten maken. Wij bewaken de kwaliteit met controles, deels automatisch en
          deels door mensen. Jij beslist over je strategie, je budget en wat je aanlevert. Voor
          het werk dat wij binnen de afspraken van artikel 3 zelf doen, zijn wij
          verantwoordelijk voor een zorgvuldige uitvoering. Praat je rechtstreeks met een
          AI-systeem van ons, dan zie of hoor je dat aan het begin van het gesprek.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">9. Intellectueel eigendom</h2>
        <p>
          Het Stevin-platform, inclusief code, design, AI-prompts en datamodellen,
          is eigendom van Stevin.AI B.V. of haar licentiegevers. Je krijgt een niet-exclusieve, niet-overdraagbare
          gebruikslicentie voor de duur van het abonnement. Je accounts blijven van jou, met de campagnes en de meting die erin staan, net als de
          data die jij in Stevin inbrengt.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">10. Aansprakelijkheid</h2>
        <p>
          Onze aansprakelijkheid voor directe schade is beperkt tot het bedrag dat
          je in de 3 maanden voorafgaand aan het schadeveroorzakende feit aan ons
          hebt betaald, met een absoluut maximum van EUR 5.000 per gebeurtenis.
          Indirecte schade (winstderving, gemiste besparingen, reputatieschade) is
          uitgesloten. Deze beperkingen gelden niet bij opzet of bewuste roekeloosheid.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">11. Opzegging</h2>
        <p>
          Doen wij het werk voor je, dan liggen de eerste drie maanden vast. Daarna zeg je
          per maand op, met een opzegtermijn van een maand. Gebruik je alleen het platform,
          dan zeg je maandelijks op tegen het einde van de lopende maand. Staat in de
          opdrachtbevestiging iets anders, dan geldt dat.
        </p>
        <p className="mt-3">
          Na beëindiging kun je 30 dagen lang je data opvragen. Je krijgt die in een gangbaar
          bestandsformaat, zonder extra kosten. Binnen 60 dagen na beëindiging verwijderen wij je
          data, behalve wat wij volgens de wet moeten bewaren. Ons platform en de agents die
          daarop draaien, horen bij de dienst en stoppen op de einddatum.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">12. Wijzigingen</h2>
        <p>
          Wij kunnen deze voorwaarden aanpassen. Materiele wijzigingen melden wij
          minimaal 30 dagen voor inwerkingtreding via e-mail of in-app notificatie.
          Bij doorgaand gebruik na inwerkingtreding accepteer je de nieuwe versie.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">13. Toepasselijk recht</h2>
        <p>
          Op deze voorwaarden is Nederlands recht van toepassing. Geschillen worden
          voorgelegd aan de bevoegde rechter in het arrondissement Zeeland-West-Brabant
          (rechtbank Breda), tenzij dwingend recht anders bepaalt.
        </p>
      </section>
    </article>
  )
}

function TermsEnglish() {
  return (
    <article className="prose prose-neutral max-w-none space-y-6 text-sm leading-relaxed">
      <section>
        <h2 className="text-xl font-semibold">1. Who we are</h2>
        <p>
          Stevin.AI (&quot;Stevin&quot;, &quot;we&quot;, &quot;us&quot;) is an agentic agency: an agency with its own platform.
          Stevin is operated by Stevin.AI B.V., registered in Breda, the Netherlands (KvK 42138941).
          We win customers for you and build agents that do work around that, from first
          contact to follow-up. What we do for you is set out in the order confirmation.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">2. Applicability</h2>
        <p>
          These terms apply to any use of the Stevin platform, including the
          website stevin.ai, the client portal (app.stevin.ai), the Stevin Hub
          backend (hub.stevin.ai), the Stevin Desk consultant dashboard
          (desk.stevin.ai and crm.stevin.ai) and related APIs, Slack integrations
          and bots. This list is illustrative and not limiting: the terms apply to
          the platform as a whole, including parts added later or reachable at a
          different address. By using the platform you accept these terms.
        </p>
        <p className="mt-3">
          This version applies to agreements made on or after 25 December 2026. If you
          agreed earlier, the version you accepted then remains in force until we
          announce a change under article 12.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">3. What Stevin does (and does not)</h2>
        <p>
          Stevin delivers two things, and the difference determines who is
          responsible for what.
        </p>
        <p>
          <strong>The platform</strong> signals and advises based on connected marketing data.
          It reads along and changes nothing in your accounts, unless that is agreed in the
          order confirmation.
        </p>
        <p>
          <strong>Management and agents</strong>, if you buy that from us, means we work in your
          accounts and systems on your instruction: campaigns, budgets, keywords, ads,
          measurement and follow-up. That work is done by our people and by our automated
          systems, including AI agents. The order confirmation states in which accounts, what
          kind of work, how independently and within which limits. We do not act outside
          those limits. We only change them once you confirm this by email or message. You
          remain the owner of the accounts and can withdraw our access at any time.
        </p>
        <p>
          <strong>Your approval each time.</strong> Unless the order confirmation says otherwise,
          we ask for your approval each time before we raise a budget above the agreed limit,
          publish or send anything on your behalf, delete data, change your billing or enter
          into an obligation on your behalf.
        </p>
        <p>
          <strong>Records.</strong> For every change in your accounts we record what was done,
          when, on what basis and by whom or what. You can see this on request.
        </p>
        <p>
          <strong>Advertising budget.</strong> You pay your advertising budget
          directly to the advertising platform, not to us, and we do not add a markup.
          We agree the budget and a daily cap beforehand and record it in writing. Within those limits we allocate and adjust, beyond them only
          with your approval. Costs charged by the platform remain
          for your account, including in cases of click fraud, a suspended account or a
          platform pricing change, unless those costs result from our intent or
          conscious recklessness.
        </p>
        <p>
          <strong>What we do and do not promise.</strong> We make every effort to
          improve your results, but we do not guarantee any number of enquiries, any
          cost per enquiry, any revenue, any position in search results, or approval of
          ads by the platform. Those outcomes also depend on your market, your offer,
          your own follow-up, and on decisions by third parties such as Google and Meta
          over which we have no control.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">4. Account and access</h2>
        <p>
          You are responsible for securing your login credentials. Stevin supports
          SSO via Google and magic-link login. Tokens from connected platforms
          (Google Ads, Meta, GA4, Search Console, etc.) are stored encrypted and
          used only for data sync supporting your reporting. We do not share
          tokens with third parties outside the described platform APIs.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">5. Fees and billing</h2>
        <p>
          Fees and payment terms are set out in a separate service agreement per
          client. Absent specific arrangements: monthly invoicing in advance,
          payment term 14 days. All amounts stated are exclusive of VAT. Your
          advertising budget never appears on our invoice; you pay that directly to
          the advertising platform.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">6. Availability and SLA</h2>
        <p>
          We aim for 99.5% platform availability on a monthly basis, measured
          across the Stevin Hub backend. Planned maintenance windows are
          announced at least 48 hours in advance. For extended outages the
          consultant receives a notification via Slack and/or email.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">7. Data processing</h2>
        <p>
          Stevin processes personal data and marketing data from your clients
          only to the extent necessary to deliver the service. Details are in
          our <a href="/privacy" className="underline">privacy policy</a>. For
          client engagements a Data Processing Agreement (DPA) applies between
          you and Stevin.AI B.V., available on request.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">8. AI-generated output</h2>
        <p>
          Advice, signals, briefings and reports within Stevin are (co-)generated
          by AI models from external AI providers (see Annex 1 to the data
          processing agreement). Output
          does not replace professional marketing judgement. AI can make mistakes. We safeguard quality with checks, partly automated and partly
          done by people. You decide on your strategy, your budget and what you supply. For the
          work we do ourselves within the agreements of article 3, we are responsible for
          careful execution. If you talk directly to one of our AI systems, you will see or
          hear that at the start of the conversation.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">9. Intellectual property</h2>
        <p>
          The Stevin platform, including code, design, AI prompts and data
          models, is owned by Stevin.AI B.V. or its licensors. You receive a non-exclusive,
          non-transferable usage licence for the duration of the subscription.
          Your accounts remain yours, including the campaigns and measurement in them, as does
          the data you bring into Stevin.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">10. Liability</h2>
        <p>
          Our liability for direct damages is capped at the amount you paid us
          in the 3 months preceding the event causing the damage, with an
          absolute maximum of EUR 5,000 per event. Indirect damages (lost
          profits, missed savings, reputational damage) are excluded. These
          limitations do not apply in case of intent or gross negligence.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">11. Termination</h2>
        <p>
          If we do the work for you, the first three months are fixed. After that you can
          terminate monthly, with one month&apos;s notice. If you only use the platform, you can
          terminate monthly, effective at the end of the running month. If the order
          confirmation says otherwise, that applies.
        </p>
        <p className="mt-3">
          After termination you can request your data for 30 days. You receive it in a common
          file format at no extra cost. We delete your data within 60 days after termination,
          except for what we are required to keep by law. Our platform and the agents running on
          it are part of the service and stop on the end date.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">12. Changes</h2>
        <p>
          We may amend these terms. We will announce material changes at least
          30 days before they take effect, by email or in-app notification.
          Continued use after the effective date constitutes acceptance of the
          new version.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold">13. Governing law</h2>
        <p>
          These terms are governed by Dutch law. Disputes will be submitted to
          the competent court in the Zeeland-West-Brabant district (court of
          Breda), unless mandatory law dictates otherwise.
        </p>
      </section>
    </article>
  )
}
