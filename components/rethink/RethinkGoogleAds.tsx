import ContactForm from '@/components/ContactForm'
import { Link } from '@/i18n/navigation'
import NodeWatermerk from './NodeWatermerk'
import { DonkerBlok, Garantie, Kennismaken, Kosten, LeesVerder, Punten, Vragen, h2Stijl, tekst } from './RethinkBlokken'

// De nieuwe /google-ads-uitbesteden (W-535), in de stijl van de homepage.
// Zoekterm "ads uitbesteden" (docs/zoekintentie/stevin.ai.md in Stevin-Hub):
// commerciele SERP, dienstpagina, de soort klopt. Daarom blijven de kop, de
// kostenkop en de vragen die de zoekvraag beantwoorden staan, ingekort.
//
// Weg: de diagnose als verplichte eerste stap en "Start de diagnose", de
// voor-en-natabel (zei hetzelfde als de herkenning), "dag en nacht" (niet
// waar te maken) en het Desk-scherm onderaan (zwaar op mobiel).

const HERKEN = [
  {
    t: 'Je account staat niet op jouw naam',
    d: 'Het bureau maakte het aan, dus het is van hen. Stop je, dan begin je opnieuw: geen historie, geen leerdata, geen campagnes.',
  },
  {
    t: 'Je krijgt cijfers, geen antwoord',
    d: 'Een rapport vol vertoningen en klikken. Hoeveel aanvragen er echt bij kwamen, weet niemand precies.',
  },
  {
    t: 'Je weet niet wat er gedaan is',
    d: 'De factuur komt elke maand. Wat er die maand in je account veranderd is, staat nergens.',
  },
  {
    t: 'Er zit een marge op je mediabudget',
    d: 'Je betaalt 2.000 euro aan advertenties, maar hoeveel daarvan bij Google aankomt, kun je niet zien.',
  },
]

const STAPPEN = [
  {
    t: 'Eerst zetten we alles goed',
    d: 'Meting die elke aanvraag telt, de koppeling met je CRM, en opgeruimde campagnes. Dit gebeurt voordat er een euro extra naar advertenties gaat.',
  },
  {
    t: 'Daarna beheren we actief',
    d: "Zoektermen, biedingen, advertenties en landingspagina's. We sturen op aanvragen en omzet, niet op klikken. Valt je meting uit, dan zien we dat dezelfde dag.",
  },
  {
    t: 'Je ziet wat er gedaan is',
    d: 'Elke wijziging staat met datum en reden in een logboek. Je weet dus altijd waarvoor je betaalt.',
  },
]

// Google naast Meta (W-535, opdracht van Koen via Dot, 27 dec 2026). Een bedacht
// voorbeeld, geen klantcase. "Meestal bij Google" volgt de kennislaag: bij een
// klein budget en bestaande zoekvraag eerst die zoekvraag bedienen
// (docs/knowledge/ADVISOR_KNOWLEDGE.md in Stevin-Hub).
const GOOGLE_META = [
  {
    t: 'Op Google zoekt iemand al',
    d: "Een stel wil een nieuwe badkamer en typt 'badkamer laten plaatsen' in. Ze zien je advertentie en vragen een offerte aan. Zoekt er bij jou in de buurt bijna niemand, dan helpt meer budget voor die advertentie weinig.",
  },
  {
    t: 'Op Instagram zien ze wat jij maakt',
    d: 'De buren zitten op de bank en zien foto\'s van een badkamer die jij net hebt opgeleverd. Ze waren niet aan het zoeken, maar nu praten ze erover. Misschien vragen ze meteen een offerte aan. Misschien pas over een halfjaar.',
  },
  {
    t: 'Samen kunnen ze elkaar helpen',
    d: 'Wie je werk op Instagram zag, kan je later op Google opzoeken. Zoeken er genoeg mensen naar jouw vak, dan beginnen we meestal bij Google. Meta komt erbij als je meer mensen wilt bereiken dan er nu zoeken.',
  },
]

const VRAGEN = [
  {
    v: 'Wat kost het om Google Ads uit te besteden?',
    a: 'Vanaf €1.499 per maand, met een eenmalige opstart van €3.499, excl. btw. Daarbovenop komt je advertentiebudget, dat je rechtstreeks aan Google betaalt vanaf je eigen account. Wij rekenen er geen marge op. Wat je precies betaalt hangt af van het werk, niet van je budget.',
  },
  {
    v: 'Blijft mijn Google Ads-account van mij?',
    a: 'Ja. Het account staat op naam van jouw bedrijf en jij houdt beheerdersrechten. De historie en de leerdata zitten in dat account. Kijk het zelf na in drie schermen: ben jij beheerder in Google Ads, ben jij beheerder in GA4, en ben jij beheerder in Tag Manager? Kijk ook wie de advertenties betaalt. Loopt dat via de factuur van je bureau, dan stoppen je advertenties zodra je het bureau ontkoppelt. Je account en de historie blijven wel van jou. Vraag dit bij elke partij na en laat het op papier zetten.',
  },
  {
    v: 'Hoe weet ik of mijn huidige bureau het goed doet?',
    a: 'Kijk in de wijzigingsgeschiedenis van je account wat er de afgelopen 90 dagen is gedaan. Zoek je bedrijf op in het openbare transparantieregister van Google en kijk wie er als betaler staat. En leg je aanvragen van vorige maand naast je dashboard.',
  },
  {
    v: 'Doen jullie ook SEA, Shopping en Microsoft Ads?',
    a: 'Ja. Google Ads is meestal het zwaartepunt, maar Shopping, YouTube, Microsoft Ads en de sociale kanalen horen bij hetzelfde werk.',
  },
  {
    v: 'Hoe snel gaat het van start?',
    a: 'Eerst zetten we het fundament goed, daarna gaat er extra budget naar campagnes. Hoe lang dat duurt hangt af van wat er te repareren valt. Dat hoor je in de kennismaking.',
  },
  {
    v: 'Verlies ik controle als AI meekijkt?',
    a: 'Nee. Jij beslist over je budget, en alles wat er gebeurt staat in een logboek waar je altijd in kunt kijken.',
  },
]

/**
 * Kop met een kort formulier ernaast (telefoon: eronder), voor bezoekers uit
 * advertenties. Vervangt het bewegende brein: op een telefoon stond de knop op
 * 974 px terwijl het scherm bij 844 ophoudt, zonder bewijs in beeld (29 dec 2026).
 * Het citaat zijn de eerste twee zinnen die Hans op 21 nov 2026 bevestigde (LOGBOEK
 * Hans Schepers), dezelfde als in CaseCarousel. Letterlijk laten staan.
 */
function KopMetFormulier() {
  return (
    <section className="relative overflow-hidden bg-primary px-6 pb-16 pt-4 text-white sm:pt-14 lg:pb-24">
      <NodeWatermerk seed={11} thema="donker" />
      <div className="relative mx-auto grid max-w-[1152px] gap-x-14 gap-y-8 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_1fr]">
        <div>
          <p className="m-0 mb-4 hidden koplabel text-accent sm:block">Google Ads uitbesteden</p>
          <h1 className="m-0 text-balance kop text-white" style={{ ...h2Stijl, fontSize: 'clamp(min(30px, 8.2vw), 3.8vw, 52px)' }}>
            Google Ads uitbesteden. <span className="kop-rust">Zonder de controle kwijt te raken.</span>
          </h1>
          <p className="m-0 mt-5 max-w-[560px] text-[18px] leading-[1.5] text-white/80">
            Je ziet wat er in je account gebeurt en wat het oplevert. Je account blijft van jou.
          </p>
          <p className="m-0 mt-5 border-l-2 border-accent pl-4 text-[16px] leading-[1.5] text-white">
            Niet tevreden na de eerste maand? Dan betaal je die maand niet en stopt de opdracht. De opstart en je advertentiebudget
            betaal je wel.{' '}
            <a href="#garantie" className="text-white/70 underline underline-offset-4 hover:text-white">
              Zo werkt de garantie
            </a>
          </p>
        </div>

        <div id="aanvraag" data-chat-wijkt="" className="scroll-mt-24 rounded-[20px] bg-white p-6 text-primary sm:p-8 lg:row-span-2 lg:self-start">
          <h2 className="m-0 font-display text-[22px] font-bold leading-[1.25]" style={{ letterSpacing: '-0.01em' }}>
            Plan een kennismaking
          </h2>
          <p className="m-0 mb-5 mt-2 text-[16px] leading-[1.5] text-[#2A3A54]">
            We kijken een half uur samen in je account. Je hoort wat wij als eerste zouden aanpassen.
          </p>
          <ContactForm
            kort
            websiteField
            subject="Kennismaking Google Ads"
            submitLabel="Vraag een kennismaking aan"
            doneTitle="Je aanvraag is binnen"
            doneBody="We nemen binnen een werkdag contact met je op om een moment te kiezen."
          />
        </div>

        <div className="lg:self-start">
          <figure className="m-0">
            <blockquote className="m-0 citaat text-[22px] leading-[1.35] text-white">
              “Ik was al blij als er iemand een keer belde. Nu zijn we weer offertes aan het maken.”
            </blockquote>
            <figcaption className="mt-3 text-[14px] text-white/70">
              Hans, Hans Schepers Stoffering.{' '}
              <Link href="/case-studies/hans-schepers" className="underline underline-offset-4 hover:text-white">
                Lees zijn verhaal
              </Link>
            </figcaption>
          </figure>
          <p className="m-0 mt-7 text-[16px] leading-[1.5] text-white/80">
            Vanaf €1.499 per maand, met een eenmalige opstart van €3.499. Exclusief btw en advertentiebudget.
          </p>
        </div>
      </div>
    </section>
  )
}

// Teksten en cijfers gelijk aan de casepagina's; daar staat ook de volledige meting.
const CASES = [
  {
    href: '/case-studies/hans-schepers',
    klant: 'Hans Schepers Stoffering',
    getal: 'Bijna 3x',
    d: 'zoveel gemeten contact per maand: formulieren, chats en klikken op telefoon en mail.',
    noot: 'Google Ads, 21 oktober tot en met 25 november 2026, vergeleken met 1 juli tot en met 20 oktober. In de tweede periode ging het dagbudget omhoog, is de meting hersteld en kwam de chat erbij. Een deel van de stijging komt daarvan.',
  },
  {
    href: '/case-studies/sterker-witgoed',
    klant: 'Sterker Witgoed',
    getal: '1 van 128',
    d: 'klikken op refurbished ging na het herstel nog naar een apparaat dat als nieuw stond. Daarvoor was dat 2 van de 3.',
    noot: 'Gemeten van 21 tot 23 november 2026.',
  },
]

function Cases() {
  return (
    <section className="px-6" style={{ paddingTop: 88, paddingBottom: 88 }}>
      <div className="mx-auto max-w-[1152px]">
        <h2 className="m-0 max-w-[20ch] kop text-primary" style={h2Stijl}>
          Wat we voor klanten deden.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CASES.map((c) => (
            <Link key={c.href} href={c.href} className="flex flex-col rounded-[20px] bg-[#F3F7FF] p-8 text-primary transition-colors hover:bg-[#E2EEFF]">
              <span className="koplabel text-accent">{c.klant}</span>
              <span className="mt-4 font-display text-[44px] font-extrabold leading-none" style={{ letterSpacing: '-0.03em' }}>
                {c.getal}
              </span>
              <span className="mt-3 text-[18px] leading-[1.5] text-[#2A3A54]">{c.d}</span>
              <span className="mt-4 text-[13px] leading-[1.5] text-[#5A6A85]">{c.noot}</span>
              <span className="mt-5 text-[16px] font-semibold underline underline-offset-4">Bekijk de case</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function RethinkGoogleAds() {
  return (
    <main className="bg-white">
      <KopMetFormulier />

      <section className="px-6 pb-24 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] kop text-primary" style={h2Stijl}>
            Waarom uitbesteden vaak verkeerd voelt.
          </h2>
          <Punten items={HERKEN} />
          <p className={`m-0 mt-10 max-w-[620px] ${tekst}`}>Dit zijn geen uitzonderingen. Zo werkt de markt, zolang niemand meekijkt.</p>
        </div>
      </section>

      <DonkerBlok seed={23} label="Hoe wij het doen">
        <h2 className="m-0 max-w-[18ch] kop text-white" style={h2Stijl}>
          Eerst goed zetten, dan pas beheren.
        </h2>
        <Punten items={STAPPEN} donker kolommen={3} />
      </DonkerBlok>

      <Cases />

      <Kosten kop="Google Ads en SEA uitbesteden: de kosten." kanaal="Google Ads" />

      <section id="google-of-meta" className="scroll-mt-24 bg-[#F3F7FF] px-6" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] kop text-primary" style={h2Stijl}>
            Google of Meta?{' '}
            <span className="kop-rust">Ze doen niet hetzelfde.</span>
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Met een advertentie in de zoekresultaten van Google bereik je vooral mensen die al iets zoeken. Op Facebook en
            Instagram, allebei van Meta, bereik je ook mensen die er nog niet mee bezig waren. Stel, je verkoopt en plaatst
            badkamers.
          </p>
          <Punten items={GOOGLE_META} kolommen={3} />
        </div>
      </section>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[18ch] kop text-primary" style={h2Stijl}>
            Het gaat ons om opdrachten,{' '}
            <span className="kop-rust">niet om klikken.</span>
          </h2>
          <div className={`mt-6 flex max-w-[680px] flex-col gap-5 ${tekst}`}>
            <p className="m-0">
              Iemand ziet &apos;s avonds je advertentie op Instagram, klikt de volgende ochtend op je advertentie in Google en vraagt
              een offerte aan. Google en Meta kunnen die aanvraag dan allebei meetellen. Tel je hun rapporten bij elkaar op, dan kom
              je op twee aanvragen. Je kreeg er maar een.
            </p>
            <p className="m-0">
              We gebruiken die rapporten om je advertenties bij te sturen. Of het werkt, kijken we na in je eigen cijfers: bij een
              vakbedrijf de opdrachten, bij een webwinkel de betaalde bestellingen. Weten we ook wat inkoop, verzending en retouren je
              kosten, dan rekenen we uit wat je eraan overhoudt.
            </p>
          </div>
        </div>
      </section>

      <Vragen kop="Wat ondernemers ons vragen" vragen={VRAGEN} />

      <LeesVerder
        items={[
          { label: 'Google Ads-conversies meten', href: '/blog/google-ads-conversies-meten', d: 'Vier fouten die je cijfers waardeloos maken, en hoe je ze nakijkt.' },
          { label: 'Wat kost Google Ads uitbesteden?', href: '/blog/wat-kost-google-ads-uitbesteden', d: 'Wat bureaus vragen, wat erin zit, en wat je vraagt voordat je tekent.' },
        ]}
      />

      <Garantie />

      <Kennismaken />
    </main>
  )
}
