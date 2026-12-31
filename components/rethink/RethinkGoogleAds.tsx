import ContactForm from '@/components/ContactForm'
import PijlKnop from '@/components/PijlKnop'
import { Link } from '@/i18n/navigation'
import BreinFunnel from './BreinFunnel'
import { Garantie, Knop, LeesVerder, Vragen, tekst } from './RethinkBlokken'

// /google-ads-uitbesteden in de vorm van de homepage (W-1076) en de
// huisstijlgids van 23 dec 2026: een gedachte per scherm, twee kleuren per vlak,
// geen stippen, geen staande streep, de garantie en de prijs op een plek.
// Koen, 30 dec 2026: "te druk?", "doen we dat streepje nog", "we steken veel
// tijd in ons design. dan moet dat ook consequent zijn".
//
// Zoekterm "ads uitbesteden" (docs/zoekintentie/stevin.ai.md in Stevin-Hub):
// de kop, de kosten en de vragen die de zoekvraag beantwoorden blijven staan.

const GROOT = { fontSize: 'clamp(min(36px, 9.8vw), 5.6vw, 84px)' } as const

// Echte regels uit het logboek van een klant, dezelfde als in LogboekSchuif.tsx
// (W-964). Zonder klantnaam. Niet mooier maken dan ze zijn.
const LOGBOEK = [
  { dag: '30 nov', wat: 'Actieteksten gaan om middernacht terug naar de standaardversie.', wie: 'Akkoord consultant, 21:55' },
  { dag: '6 nov', wat: 'Avondcampagne weer aan, met een lager budget.', wie: 'Akkoord klant, 14:44' },
  { dag: '1 nov', wat: 'Doel-ROAS verlaagd, zoals afgesproken met de klant.', wie: 'Akkoord klant, 26 oktober' },
]

const VRAGEN = [
  {
    v: 'Wat kost het om Google Ads uit te besteden?',
    a: 'Vanaf €1.499 per maand, met een eenmalige opstart van €3.499, excl. btw. Daarbovenop komt je advertentiebudget, dat je rechtstreeks aan Google betaalt vanaf je eigen account. Wij rekenen er geen marge op. Wat je precies betaalt hangt af van het werk, niet van je budget.',
  },
  {
    v: 'Blijft mijn Google Ads-account van mij?',
    a: 'Ja. Het account staat op naam van jouw bedrijf en jij houdt beheerdersrechten. De historie en de leerdata zitten in dat account. Staat je account nu nog op naam van je bureau, dan zoeken wij uit hoe je het op jouw naam krijgt.',
  },
  {
    v: 'Hoe weet ik of mijn huidige bureau het goed doet?',
    a: 'Kijk in de wijzigingsgeschiedenis van je account wat er de afgelopen 90 dagen is gedaan. Zoek je bedrijf op in het openbare transparantieregister van Google en kijk wie er als betaler staat. En leg je aanvragen van vorige maand naast je dashboard. Liever niet zelf doen? In de kennismaking kijken we er samen naar.',
  },
  {
    v: 'Google of Meta, waar begin ik?',
    a: 'Op Google bereik je vooral mensen die al zoeken. Op Facebook en Instagram, allebei van Meta, bereik je ook mensen die er nog niet mee bezig waren. Stel, je plaatst badkamers. Dan zoekt een stel op Google naar iemand die hun badkamer plaatst, en zien de buren op Instagram foto\'s van een badkamer die jij net hebt opgeleverd. Zoeken er genoeg mensen naar jouw vak, dan beginnen we meestal bij Google. Meta komt erbij als je meer mensen wilt bereiken dan er nu zoeken.',
  },
  {
    v: 'Hoe weet ik of het echt iets oplevert?',
    a: 'Google en Meta kunnen dezelfde aanvraag allebei meetellen. Wij kijken het na in je eigen cijfers: bij een vakbedrijf de opdrachten, bij een webwinkel de betaalde bestellingen.',
  },
  {
    v: 'Doen jullie ook SEA, Shopping en Microsoft Ads?',
    a: 'Ja. Google Ads is meestal het zwaartepunt, maar Shopping, YouTube, Microsoft Ads en de sociale kanalen horen bij hetzelfde werk.',
  },
  {
    v: 'Hoe snel gaat het van start?',
    a: 'Eerst zetten we de basis goed, daarna gaat er extra budget naar campagnes. Hoe lang dat duurt hangt af van wat er te repareren valt. Dat hoor je in de kennismaking.',
  },
  {
    v: 'Verlies ik controle als AI meekijkt?',
    a: 'Nee. Jij beslist over je budget, en alles wat er gebeurt staat in een logboek waar je altijd in kunt kijken.',
  },
]

/** De twee blokken uit het logo, groot en half uit beeld (huisstijlgids, "Ons element"). */
function Blokken({ className }: { className: string }) {
  return (
    <svg viewBox="6 7 36 34" aria-hidden="true" className={`pointer-events-none absolute ${className}`} fill="currentColor">
      <rect x="6" y="7" width="30" height="14" rx="4" />
      <rect x="12" y="27" width="30" height="14" rx="4" />
    </svg>
  )
}

// Stilstand kijkt de Hub elk uur na, een klikreeks elk kwartier, dag en nacht
// (docs/kennis/GOOGLE_ADS_BEHEER_W1048.md in Stevin-Hub, W-1097 en W-1099).
const TOELICHTING = [
  {
    kop: '24/7 campagnebewaking',
    tekst: 'Dag en nacht controleren we elk uur of je advertenties nog draaien, en vaker of er vreemde klikken zijn. Bij aanhoudende stilstand of een verdachte reeks klikken krijgen wij een melding.',
  },
  {
    kop: 'Telefoontjes tellen mee',
    tekst: 'We koppelen je telefooncentrale en je CRM, als die te koppelen zijn. Leg je vast wie klant wordt, dan zie je soms welke campagne die klant opleverde.',
  },
  {
    kop: '100% tevredenheidsgarantie',
    tekst: 'Niet tevreden na de eerste maand? Dan betaal je het maandbedrag van die maand niet en stopt de opdracht. De opstart en je advertentiebudget vallen hier niet onder.',
  },
]

/** De toelichting op de kop, met het korte formulier ernaast (telefoon: het formulier eerst). */
function ToelichtingMetFormulier() {
  return (
    <section className="px-6 py-14 sm:py-28">
      <div className="mx-auto grid max-w-[1152px] gap-x-20 gap-y-14 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div id="aanvraag" data-chat-wijkt="" className="scroll-mt-24 rounded-[20px] bg-[#F3F7FF] p-6 text-primary sm:p-8 lg:order-2">
          <h2 className="m-0 mb-5 font-display text-[22px] font-bold leading-[1.25]" style={{ letterSpacing: '-0.01em' }}>
            Je laat geld liggen. Plan nu een afspraak.
          </h2>
          <ContactForm
            kort
            websiteField
            hulp={{
              vraag: 'Waar wil je hulp bij? (meer mag)',
              opties: ['Google Ads', 'Andere kanalen', 'Automatisering'],
              aan: ['Google Ads'],
            }}
            subject="Kennismaking Google Ads"
            submitLabel="Plan nu een afspraak"
            daarna="We nemen binnen een werkdag contact met je op om een moment te kiezen."
            doneTitle="Je aanvraag is binnen"
            doneBody="We nemen binnen een werkdag contact met je op om een moment te kiezen."
          />
        </div>
        <div>
          <h2 className="m-0 kop text-primary" style={{ fontSize: 'clamp(min(36px, 9.8vw), 4.2vw, 60px)' }}>
            Wij letten op. Jij ziet wat het oplevert.
          </h2>
          <ul className="m-0 mt-10 list-none p-0">
            {TOELICHTING.map((t) => (
              <li key={t.kop} className="border-t border-primary/20 py-6">
                <h3 className="m-0 font-display text-[21px] font-bold leading-snug text-primary">{t.kop}</h3>
                <p className={`m-0 mt-2 max-w-[500px] ${tekst}`}>{t.tekst}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function RethinkGoogleAds() {
  return (
    <main className="bg-white">
      <BreinFunnel />
      <ToelichtingMetFormulier />

      {/* De eerste twee zinnen die Hans op 21 nov 2026 bevestigde (LOGBOEK Hans Schepers). Letterlijk laten staan. */}
      <section className="relative overflow-hidden bg-accent px-6 pb-72 pt-28 sm:py-40">
        <Blokken className="-bottom-16 -right-24 w-[300px] text-primary sm:-right-40 sm:bottom-auto sm:top-1/2 sm:w-[min(46vw,640px)] sm:-translate-y-1/2" />
        <div className="relative mx-auto max-w-[1152px]">
          <figure className="m-0 max-w-[640px]">
            <blockquote className="m-0 citaat text-white" style={{ fontSize: 'clamp(min(36px, 9.6vw), 4.4vw, 64px)' }}>
              “Ik was al blij als er iemand een keer belde. Nu zijn we weer offertes aan het maken.”
            </blockquote>
            <figcaption className="mt-7 font-display text-[16px] font-medium text-primary">Hans, Hans Schepers Stoffering</figcaption>
          </figure>
          <div className="mt-8">
            <PijlKnop href="/case-studies/hans-schepers" data-cta="google_ads_case_hans" className="pijlknop-op-blauw">
              Lees de case
            </PijlKnop>
          </div>
        </div>
      </section>

      <section className="px-6 py-28 sm:py-40">
        <div className="mx-auto grid max-w-[1152px] gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="m-0 kop text-primary" style={GROOT}>
              Je ziet wat we doen.
            </h2>
            <p className={`m-0 mt-8 max-w-[440px] ${tekst}`}>
              Elke wijziging staat in een logboek, met datum en akkoord. Dit zijn drie regels uit het logboek van een klant. Je account staat op
              jouw naam, ook als je bij ons weggaat.
            </p>
          </div>
          <ol className="m-0 list-none p-0 lg:pt-2">
            {LOGBOEK.map((r) => (
              <li key={r.dag} className="grid grid-cols-[72px_1fr] gap-x-4 border-t border-primary/20 py-6 text-primary">
                <span className="pt-1 text-[16px] font-medium">{r.dag}</span>
                <div>
                  <p className="m-0 font-display text-[20px] font-medium leading-snug sm:text-[22px]">{r.wat}</p>
                  <p className="m-0 mt-2 text-[15px] text-[#5A6A85]">{r.wie}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Bedragen zoals op de homepage en /tarieven (W-1059). */}
      <section className="px-6 pt-28 sm:pt-40" aria-labelledby="kosten">
        <div className="mx-auto max-w-[1152px]">
          <h2 id="kosten" className="m-0 max-w-[14ch] kop text-primary" style={GROOT}>
            Wat kost Google Ads uitbesteden?
          </h2>
          <span aria-hidden="true" className="mt-14 block h-3.5 w-full rounded-[4px] bg-accent" />
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
            <div>
              <h3 className="m-0 font-display text-[24px] font-bold text-primary sm:text-[28px]" style={{ letterSpacing: '-0.02em' }}>
                Marketing en sales
              </h3>
              <p className={`m-0 mt-1 ${tekst}`}>Google Ads, samen met je andere kanalen</p>
            </div>
            <p className="m-0 kop text-primary" style={{ fontSize: 'clamp(56px, 8vw, 120px)' }}>
              €1.499
            </p>
          </div>
          {/* De prijs staat alleen hier, met wat je ervoor krijgt (Koen, 30 dec: "zonder context klinkt dit veel"). */}
          <ul className="m-0 mt-10 grid list-none gap-x-10 p-0 zij:grid-cols-3">
            {[
              'We doen je campagnes en verbeteren je website.',
              'We kijken welke campagnes je werk opleveren, via je CRM.',
              'We sturen bij op aanvragen en omzet, niet op klikken.',
            ].map((t) => (
              <li key={t} className="border-t border-primary/20 py-5 text-[18px] font-medium leading-[1.4] text-primary">
                {t}
              </li>
            ))}
          </ul>
          <p className={`m-0 mt-8 max-w-[680px] ${tekst}`}>
            Vanafprijs per maand, excl. btw. De opstart kost eenmalig €3.499. Je advertentiebudget betaal je zelf aan Google. Wij rekenen
            er geen marge op.{' '}
            <Link href="/tarieven" data-cta="kosten_tarieven" className="font-semibold text-accent underline underline-offset-4">
              Alle tarieven
            </Link>
          </p>
        </div>
      </section>

      <div className="pt-12 sm:pt-20">
        <Garantie />
      </div>

      {/* /social-media-uitbesteden linkt naar dit anker, het antwoord staat bij de vragen. */}
      <div id="google-of-meta" className="scroll-mt-24">
        <Vragen kop="Wat ondernemers ons vragen" vragen={VRAGEN} />
      </div>

      <LeesVerder
        items={[
          { label: 'Google Ads-conversies meten', href: '/blog/google-ads-conversies-meten', d: 'Vier fouten die je cijfers waardeloos maken, en hoe je ze nakijkt.' },
          { label: 'Wat kost Google Ads uitbesteden?', href: '/blog/wat-kost-google-ads-uitbesteden', d: 'Wat bureaus vragen, wat erin zit, en wat je vraagt voordat je tekent.' },
          { label: 'Case Sterker Witgoed', href: '/case-studies/sterker-witgoed', d: 'Refurbished apparaten stonden in de advertenties als nieuw. Zo is dat hersteld.' },
        ]}
      />

      <section id="kennismaken" className="scroll-mt-24 bg-primary px-6 py-28 text-white sm:py-44">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[14ch] kop text-white" style={{ fontSize: 'clamp(min(40px, 10.8vw), 7vw, 104px)' }}>
            Wat zouden wij als eerste doen?
          </h2>
          <p className="m-0 mt-8 max-w-[520px] text-[19px] leading-[1.55] text-white/80">
            Dat hoor je in een half uur. Past het niet, dan zeggen we dat ook.
          </p>
          <div className="mt-8">
            <Knop cta="kennismaking" licht />
          </div>
        </div>
      </section>
    </main>
  )
}
