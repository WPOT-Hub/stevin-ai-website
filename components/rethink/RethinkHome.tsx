import PijlKnop from '@/components/PijlKnop'
import { Link } from '@/i18n/navigation'
import KlantWissel from './KlantWissel'
import { KOPPELING_LIVE } from './RethinkIntegraties'
import RouteReis, { type Halte } from './RouteReis'
import { Garantie, tekst } from './RethinkBlokken'

/**
 * De Nederlandse homepage: de route (W-1076). Koen koos op 26 dec 2026 uit tien
 * richtingen nummer 8, met rust als eerste eis: een gedachte per scherm, twee
 * kleuren per vlak, weinig logo's. De vorige opbouw (W-535 en W-1058, met de
 * casekaarten, het logboek en het scrollverhaal) staat in de git-geschiedenis
 * van dit bestand tot 114001b.
 *
 * De regel boven de kop blijft staan, want daar zoeken mensen op (W-684).
 * Een belofte over wat ons team als dienst doet mag, een softwarefunctie die er
 * niet is niet (Koen, 11 okt 2026).
 */

const GROOT = { fontSize: 'clamp(min(36px, 9.8vw), 5.6vw, 84px)' } as const

const HALTES: Halte[] = [
  {
    bron: 'google_ads',
    // Koens eigen kop, 26 dec 2026 11:15.
    kop: 'Vindt je klant jou,\nof je concurrent?',
    tekst:
      'Je klant pakt zijn telefoon. Hij zoekt in Google, of hij vraagt het aan ChatGPT. Wij zorgen dat hij jou vindt, voor het werk dat jij het liefst doet.',
  },
  {
    bron: 'website',
    kop: 'Hij laat zijn nummer achter.',
    tekst: 'Je site vraagt alleen wat je echt nodig hebt. En we meten elke aanvraag, of die nu via het formulier, de telefoon of de mail komt.',
  },
  {
    bron: 'telefonie',
    kop: 'Of hij belt. Om 22:21.',
    tekst: 'Jij zit op de bank. Je agent neemt op, vraagt wat er aan de hand is en plant een afspraak met je monteur.',
  },
  {
    bron: 'crm',
    kop: 'Jij weet het meteen.',
    tekst: 'Naam, nummer en vraag staan direct op je telefoon. Bij Marcel van Ecomy Energie werkt het al zo.',
    knop: { href: '/case-studies/ecomy-energie', label: 'Lees de case', cta: 'route_case_ecomy' },
  },
  {
    bron: 'offertes',
    kop: 'Je offerte blijft niet liggen.',
    tekst: 'Een agent houdt bij welke offertes nog openstaan. Hoor je na een week niets, dan gaat er een belletje of een mailtje achteraan.',
  },
  {
    bron: 'verkoop',
    kop: 'Hij wordt klant.',
    tekst: 'En jij weet via welke advertentie hij binnenkwam. Zo kreeg Hans bijna drie keer zoveel aanvragen.',
    knop: { href: '/case-studies/hans-schepers', label: 'Lees de case', cta: 'route_case_hans' },
  },
  {
    // Koen, 26 dec 2026: "Bestaande klanten onderhouden moet er nog bij" en
    // "We stimuleren herhaalaankoop en ambassadeurs".
    bron: 'klantgegevens',
    kop: 'Hij komt terug.\nEn neemt\niemand mee.',
    tekst:
      'Wie tevreden is, komt terug en vertelt het door. Je agent vraagt om een review en geeft een seintje als het tijd is voor onderhoud.',
  },
  {
    bron: 'brein',
    kop: 'Het brein onthoudt het.',
    tekst: 'Welke advertentie werkte, wat je afsprak en waarom. Zo hoeven we bij de volgende aanvraag niet opnieuw te beginnen.',
  },
]

// Koen, 12 okt 09:29: "we kijken of je uberhaupt meer werk aan kan, budget
// verlagen is natuurlijk ook een optie".
const BUDGET = [
  'We kijken eerst of je meer werk aankunt.',
  'We rekenen uit of meer budget loont. Soms kun je beter minder uitgeven.',
  'Pas als jij ja zegt, passen we je budget aan.',
  'Na een week laten we zien wat het opleverde.',
]

// Bedragen zoals op /tarieven (W-1059, Koen 25 dec 2026).
const PRIJZEN = [
  { kop: 'Tot en met de aanvraag', wat: 'Marketing en sales', prijs: '€1.499', breed: 'w-1/2' },
  { kop: 'Van klik tot vaste klant', wat: 'Ook opvolging, telefoon en automatisering', prijs: '€2.499', breed: 'w-full' },
]

const link = 'font-semibold text-accent underline underline-offset-4'

function Kennismaken({ cta }: { cta: string }) {
  return (
    <PijlKnop href="/kennismaking" data-cta={cta} data-open-kennismaking="" donker>
      Plan een kennismaking
    </PijlKnop>
  )
}

export default function RethinkHome() {
  return (
    <>
      <RouteReis
        haltes={HALTES}
        begin={
          <>
            <p className="m-0 mb-4 koplabel text-accent">AI-marketingbureau voor het mkb</p>
            <h1 className="m-0 kop text-white" style={{ fontSize: 'clamp(min(38px, 10.4vw), 5.2vw, 78px)' }}>
              Van eerste klik tot vaste klant.
            </h1>
            <p className="m-0 mb-5 mt-5 max-w-[440px] text-[18px] leading-[1.5] text-white/80 tablet:max-w-[560px] zij:text-[19px]">
              Stevin.AI is een agentic agency. We halen klanten voor je binnen en bouwen agents die het werk eromheen doen. Van het eerste
              contact tot de opvolging.
            </p>
            <Kennismaken cta="hero_kennismaking" />
          </>
        }
      />

      {/* Kop van Koen (W-1058). Citaat van Hans, ook op zijn case. */}
      <section className="bg-accent px-6 py-28 sm:py-40">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 kop text-white" style={{ fontSize: 'clamp(min(48px, 13vw), 8.6vw, 128px)' }}>
            Dubbel winst.{' '}
            <span className="block">
              In omzet <span className="block">en in tijd.</span>
            </span>
          </h2>
          <figure className="m-0 mt-12 max-w-[720px] sm:ml-auto sm:mt-20">
            <blockquote className="m-0 citaat text-primary" style={{ fontSize: 'clamp(24px, 2.8vw, 38px)' }}>
              “Ik was al blij als er iemand een keer belde. Nu zijn we weer offertes aan het maken.”
            </blockquote>
            <figcaption className="mt-5 text-[16px] font-medium text-primary">Hans, Hans Schepers Stoffering</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-white px-6 pt-28 sm:pt-40" aria-label="Klanten en koppelingen">
        <div className="mx-auto max-w-[1152px]">
          <KlantWissel />
          <p
            className="m-0 mt-16 max-w-[820px] font-display font-medium leading-[1.4] text-primary sm:mt-28"
            style={{ fontSize: 'clamp(21px, 2.2vw, 29px)' }}
          >
            Je hoeft niets te vervangen. We verbinden wat je al gebruikt.{' '}
            {KOPPELING_LIVE && (
              <Link href="/integraties#chatgpt-claude" className={link}>
                Stevin koppel je ook aan ChatGPT of Claude.
              </Link>
            )}{' '}
            Je wilt gevonden worden in Google, maar ook in ChatGPT.{' '}
            <Link href="/geo-optimalisatie" className={link}>
              We meten elke week of AI-assistenten jou noemen als iemand een bedrijf als het jouwe zoekt.
            </Link>
          </p>
        </div>
      </section>

      <section className="bg-white px-6 pt-28 sm:pt-40">
        <div className="mx-auto grid max-w-[1152px] gap-12 lg:grid-cols-2 lg:gap-20">
          <h2 className="m-0 kop text-primary" style={GROOT}>
            <span className="block">Jij beslist</span> over je budget.
          </h2>
          <ol className="m-0 list-none p-0">
            {BUDGET.map((s) => (
              <li key={s} className="border-t border-primary/20 py-6 font-display text-[20px] font-medium leading-snug text-primary sm:text-[22px]">
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-6 pt-28 sm:pt-40" aria-labelledby="prijs">
        <div className="mx-auto max-w-[1152px]">
          <h2 id="prijs" className="m-0 max-w-[12ch] kop text-primary" style={GROOT}>
            Wat kost het?
          </h2>
          <div className="mt-14">
            {PRIJZEN.map((p) => (
              <div key={p.kop} className="pb-12">
                <span aria-hidden="true" className={`block h-3.5 rounded-[4px] bg-accent ${p.breed}`} />
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
                  <div>
                    <h3 className="m-0 font-display text-[24px] font-bold text-primary sm:text-[28px]" style={{ letterSpacing: '-0.02em' }}>
                      {p.kop}
                    </h3>
                    <p className={`m-0 mt-1 ${tekst}`}>{p.wat}</p>
                  </div>
                  <p className="m-0 kop text-primary" style={{ fontSize: 'clamp(48px, 6.2vw, 92px)' }}>
                    {p.prijs}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className={`m-0 max-w-[680px] ${tekst}`}>
            Vanafprijzen per maand, excl. btw. De opstart kost eenmalig €3.499. Je prijs groeit niet mee met je advertentiebudget.{' '}
            <Link href="/tarieven" data-cta="prijs_tarieven" className={link}>
              Alle tarieven
            </Link>
          </p>
        </div>
      </section>

      <div className="bg-white pb-20 pt-12 sm:pb-32 sm:pt-20">
        <Garantie />
      </div>

      <section id="kennismaken" className="scroll-mt-24 bg-primary px-6 py-28 text-white sm:py-44">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[12ch] kop text-white" style={{ fontSize: 'clamp(min(40px, 10.8vw), 7vw, 104px)' }}>
            Waar loop jij opdrachten mis?
          </h2>
          <p className="m-0 mt-8 max-w-[520px] text-[19px] leading-[1.55] text-white/80">
            We nemen er een half uur de tijd voor en kijken samen waar het beter kan. Kunnen we niets voor je doen, dan zeggen we dat eerlijk.
          </p>
          <div className="mt-8">
            <Kennismaken cta="kennismaking" />
          </div>
          <p className="m-0 mt-12 text-[16px] leading-[1.6] text-white/70">
            Liever langskomen? Dat kan bij ons{' '}
            <Link
              href="/marketingbureau-breda"
              data-cta="home_breda"
              className="text-white underline underline-offset-4"
            >
              marketingbureau in Breda
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  )
}
