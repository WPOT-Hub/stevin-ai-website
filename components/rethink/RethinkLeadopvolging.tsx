import { Link } from '@/i18n/navigation'
import { DonkerBlok, Garantie, Kennismaken, LeesVerder, PaginaKop, Punten, Vragen, h2Stijl, tekst } from './RethinkBlokken'

// De nieuwe /leadopvolging (W-535), in de stijl van de homepage. Tekst uit
// data/seo-landing-pages.ts (slug leadopvolging), ingekort. Titel,
// metabeschrijving en H1 komen daar nog steeds vandaan en zijn ongewijzigd.
//
// Zoekterm "leadopvolging uitbesteden" (docs/zoekintentie/stevin.ai.md in
// Stevin-Hub): commerciele SERP, de soort klopt, maar we staan op plaats 82.
// Daarom staat de prijs er nu bij, zoals bij de concurrenten bovenaan.
//
// Weg: "Start de diagnose", alerts via Slack, de lijst met CRM-merken die we
// niet allemaal koppelen, en de links naar pagina's die verdwijnen.

const PIJN = [
  {
    t: 'Gemiste leads',
    d: 'Een formulier landt in een mailbox, een gemiste call blijft een gemiste call. Zonder centrale plek weet niemand dat er iets binnenkwam.',
  },
  {
    t: 'Te late opvolging',
    d: 'De kans op contact daalt hard na het eerste uur. Wie vrijdag een aanvraag doet en maandag wordt gebeld, is vaak al ergens anders klant.',
  },
  {
    t: 'Geen zicht op status',
    d: 'Is deze aanvraag al opgepakt? Door wie? Zonder overzicht hangt opvolging af van geheugen en goede wil.',
  },
]

const ROUTE = [
  { t: 'Lead binnen', d: 'Formulieren, telefoontjes en campagneleads op een plek, met bron, pagina en campagne erbij.' },
  { t: 'Aangevuld', d: 'Bedrijf, kanaal en vraag erbij, zodat je team weet wie er belt of mailt, en waarom.' },
  { t: 'Doorgestuurd', d: 'Naar de juiste persoon, vestiging of pijplijn in je CRM.' },
  { t: 'Opvolging bijgehouden', d: 'Wij houden bij welke aanvragen zijn opgepakt en welke nog wachten. Niets valt stil tussen systemen.' },
]

const OPNEMEN = [
  {
    t: 'Er neemt altijd iemand op',
    d: 'Kun jij of je team niet opnemen, ook buiten kantooruren, dan doet de telefoonassistent het. Ze vraagt waar het over gaat en legt de gegevens vast.',
  },
  {
    t: 'Bezoekers krijgen antwoord',
    d: 'De chat op je website beantwoordt vragen, vraagt door en zet een kennismaking klaar. Wie liever appt, kan dat ook.',
  },
  {
    t: 'Niemand valt weg',
    d: 'Wie belt en niemand spreekt, hoeft niet nog eens te bellen. Het gesprek en de gegevens staan de volgende ochtend voor je klaar.',
  },
]

const VRAGEN = [
  {
    v: 'Wat kost leadopvolging uitbesteden?',
    a: 'Als wij jouw bureau zijn, hoort leadopvolging bij het werk, vanaf €1.399 per maand. Doe je het zelf of laat je jouw agents het werk doen, dan is het vanaf €399 per maand. Beide bedragen zijn exclusief btw. Wat je precies betaalt hangt af van het werk. Ben je na de eerste maand niet tevreden, dan betaal je die maand niet.',
  },
  {
    v: 'Hoe snel wordt een lead doorgestuurd?',
    a: 'Direct. Zodra een formulier binnenkomt of er is gebeld, staat de aanvraag bij de juiste persoon en in je CRM of leadlijst.',
  },
  {
    v: 'Werkt dit met mijn CRM?',
    a: 'Heb je een CRM, dan koppelen we. Heb je er geen, dan begint het met een simpele leadlijst die van jou is. Geen nieuw systeem om te leren.',
  },
  {
    v: 'Kan leadopvolging per team of vestiging worden ingericht?',
    a: 'Ja. Leads gaan per regio, dienst of campagne naar de juiste plek, zodat elke vestiging of elk team alleen de eigen leads ziet en opvolgt.',
  },
  {
    v: 'Wat gebeurt er met leads buiten kantooruren?',
    a: 'Die gaan niet verloren. De telefoonassistent neemt op en de chat op je website blijft antwoorden. Je team ziet de volgende ochtend precies wat er binnenkwam en wat voorgaat.',
  },
  {
    v: 'Kan ik het zelf proberen?',
    a: 'Ja, met ons eigen systeem. Bel +31 76 201 0000 en praat met de telefoonassistent. Stel een vraag in de chat op deze site. Of stuur een appje naar hetzelfde nummer.',
  },
]

export default function RethinkLeadopvolging({ kop, accent }: { kop: string; accent: string }) {
  return (
    <main className="bg-white">
      <PaginaKop
        brein="crm"
        eyebrow="Leadopvolging"
        kop={kop}
        accent={accent}
        knop="leadopvolging_kop"
        lede={
          <p className="m-0">
            Wie zijn leadopvolging wil automatiseren, wil twee dingen: sneller reageren en niets missen. Wij brengen formulieren, telefoontjes
            chatberichten en aanvragen uit al je bronnen samen en zorgen dat elke lead bij de juiste persoon of in je CRM landt. Ook als niemand kan opnemen.
          </p>
        }
      />

      {/* W-964: Koens verhaal over AI en klantvriendelijkheid, 3 dec 2026. */}
      <section className="px-6 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <p className="m-0 max-w-[820px] font-display text-[22px] font-bold leading-[1.45] text-primary sm:text-[26px]">
            AI op de juiste manier is juist klantvriendelijk.
          </p>
          <p className={`m-0 mt-5 max-w-[720px] ${tekst}`}>
            Iedereen vindt het normaal dat je na 23:00 een storing niet meer doorbelt. Toch fijn als jouw klant dan geholpen wordt. Op zo&apos;n
            moment is AI klantvriendelijk, en gaat je dure aanvraag niet verloren. Grote bedrijven automatiseren hun aftersales al jaren. Nu kun
            jij dat ook.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Waar leads nu verdwijnen
          </h2>
          <Punten items={PIJN} kolommen={3} />
        </div>
      </section>

      <DonkerBlok seed={23} label="De route">
        <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-white" style={h2Stijl}>
          Zo automatiseer je leadopvolging
        </h2>
        <p className="m-0 mt-6 max-w-[620px] text-[18px] leading-[1.6] text-white/75">
          Elke lead volgt dezelfde route: binnenkomen, aanvullen, doorsturen, opvolgen. Blijft een stap hangen, dan zie je dat.
        </p>
        <Punten items={ROUTE} donker />
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 32 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Ook als niemand kan opnemen
          </h2>
          <Punten items={OPNEMEN} kolommen={3} />
        </div>
      </section>

      <section className="px-6" style={{ paddingTop: 80, paddingBottom: 32 }}>
        <div className="mx-auto max-w-[1152px] rounded-[20px] bg-[#F3F7FF] px-8 py-10 sm:px-12">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Probeer het zelf
          </h2>
          <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
            Dit werkt bij ons net zo. Hoor en lees zelf wat een beller of bezoeker meemaakt.
          </p>
          <p className="m-0 mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[16px]">
            <a href="tel:+31762010000" className="text-accent underline underline-offset-4 transition-colors hover:text-accent-dark">
              Bel +31 76 201 0000
            </a>
            <a
              href="https://wa.me/31762010000?text=Hoi%2C%20ik%20kom%20van%20de%20pagina%20leadopvolging%20op%20stevin.ai."
              className="text-accent underline underline-offset-4 transition-colors hover:text-accent-dark"
            >
              Stuur een appje
            </a>
            <span className="text-[#2A3A54]">Of stel een vraag in de chat op deze site.</span>
          </p>
        </div>
      </section>

      <Garantie />

      <section className="px-6" style={{ paddingTop: 80, paddingBottom: 32 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Het gaat ons om opdrachten, niet om klikken.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            We volgen elke aanvraag tot offerte, opdracht en omzet. Zo
            weet je welke campagne klanten oplevert, en niet alleen klikken.
          </p>
          <p className="m-0 mt-6 text-[15px]">
            <Link
              href="/marketing-intelligence"
              className="text-accent underline underline-offset-4 transition-colors hover:text-accent-dark"
            >
              Meer over marketing intelligence
            </Link>
          </p>
        </div>
      </section>

      <Vragen kop="Vragen over leadopvolging" vragen={VRAGEN} />

      <LeesVerder
        items={[
          { label: 'Je website koppelen aan je CRM', href: '/blog/crm-koppelen-aan-je-website', d: 'Wat er echt moet gebeuren, en wat de meeste koppelingen overslaan.' },
          { label: 'Een leadformulier dat echte aanvragen oplevert', href: '/blog/leadformulier-dat-echte-aanvragen-oplevert', d: 'Welke velden je schrapt en welke je toevoegt.' },
          { label: 'Klantcase: Hans Schepers Stoffering', href: '/case-studies/hans-schepers', d: 'Formulier, telefoon en mail tellen weer mee.' },
        ]}
      />

      <Kennismaken />
    </main>
  )
}
