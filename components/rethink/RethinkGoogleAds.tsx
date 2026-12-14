import { Link } from '@/i18n/navigation'
import { DonkerBlok, Garantie, Kennismaken, Kosten, LeesVerder, PaginaKop, Punten, Vragen, h2Stijl, tekst } from './RethinkBlokken'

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

const VRAGEN = [
  {
    v: 'Wat kost het om Google Ads uit te besteden?',
    a: 'Vanaf €1.399 per maand, excl. btw, bij jaarbetaling. Daarbovenop komt je advertentiebudget, dat je rechtstreeks aan Google betaalt vanaf je eigen account. Wij rekenen er geen marge op. Wat je precies betaalt hangt af van het werk, niet van je budget.',
  },
  {
    v: 'Blijft mijn Google Ads-account van mij?',
    a: 'Ja. Het account staat op naam van jouw bedrijf en jij houdt beheerdersrechten. Stop je, dan neem je de historie en de leerdata mee. Kijk het zelf na in drie schermen: ben jij beheerder in Google Ads, ben jij beheerder in GA4, en ben jij beheerder in Tag Manager? Kijk ook wie de advertenties betaalt. Loopt dat via de factuur van je bureau, dan stoppen je advertenties zodra je het bureau ontkoppelt. Je account en de historie blijven wel van jou. Vraag dit bij elke partij na en laat het op papier zetten.',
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

export default function RethinkGoogleAds() {
  return (
    <main className="bg-white">
      <PaginaKop
        brein="google_ads"
        eyebrow="Google Ads uitbesteden"
        kop="Google Ads uitbesteden."
        accent="Zonder de controle kwijt te raken."
        knop="google_ads_kop"
        lede={
          <p className="m-0">
            Je wilt je Google Ads uitbesteden, maar je kent de verhalen: rapporten die niets zeggen en een factuur die je niet kunt narekenen.
            Bij Stevin.AI weet je wat er in je account gebeurt en wat het oplevert.
          </p>
        }
      />

      <section aria-labelledby="ads-praktijk" className="px-6 pt-10 sm:pt-14">
        <div className="mx-auto max-w-[1152px] rounded-2xl border border-border bg-[#F3F6FA] px-6 py-8 sm:px-10 sm:py-10">
          <p className="m-0 text-[14px] font-semibold text-[#2A3A54]">Uit de praktijk: Sterker Witgoed</p>
          <h2 id="ads-praktijk" className="m-0 mt-2 max-w-[30ch] font-display text-2xl font-extrabold text-primary sm:text-3xl">
            Wat leverden je Google Ads op? Kijk ook in je webshop.
          </h2>
          <p className={`m-0 mt-4 max-w-[690px] ${tekst}`}>
            Bij Sterker Witgoed telden Google Ads en de webshop een ander aantal aankopen. Voor de werkelijke verkopen
            kijken we naar de bestellingen in de webshop. Daarnaast laten we apart zien welke aankopen Google aan de
            advertenties toeschrijft.
          </p>
          <Link
            href="/case-studies/sterker-witgoed"
            className="mt-4 inline-block min-h-11 rounded-sm py-2 font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Lees de klantcase van Sterker Witgoed
          </Link>
        </div>
      </section>

      <section className="px-6 pb-24 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Waarom uitbesteden vaak verkeerd voelt.
          </h2>
          <Punten items={HERKEN} />
          <p className={`m-0 mt-10 max-w-[620px] ${tekst}`}>Dit zijn geen uitzonderingen. Zo werkt de markt, zolang niemand meekijkt.</p>
        </div>
      </section>

      <DonkerBlok seed={23} label="Hoe wij het doen">
        <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-white" style={h2Stijl}>
          Eerst goed zetten, dan pas beheren.
        </h2>
        <Punten items={STAPPEN} donker kolommen={3} />
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Het gaat ons om opdrachten, niet om klikken.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            We meten tot omzet: van klik naar aanvraag, telefoontje, offerte, opdracht en omzet.
          </p>
        </div>
      </section>

      <Kosten kop="Google Ads en SEA uitbesteden: de kosten." kanaal="Google Ads" />

      <Vragen kop="Wat ondernemers ons vragen" vragen={VRAGEN} />

      <LeesVerder
        items={[
          { label: 'Klantcase: Hans Schepers Stoffering', href: '/case-studies/hans-schepers', d: 'Bijna drie keer zoveel aanvragen, voor het werk dat hij het liefst doet.' },
          { label: 'Klantcase: Sterker Witgoed', href: '/case-studies/sterker-witgoed', d: '667 handelingen in acht weken, elk met bewijs vastgelegd.' },
          { label: 'Google Ads-conversies meten', href: '/blog/google-ads-conversies-meten', d: 'Vier fouten die je cijfers waardeloos maken, en hoe je ze nakijkt.' },
          { label: 'Wat kost Google Ads uitbesteden?', href: '/blog/wat-kost-google-ads-uitbesteden', d: 'Wat bureaus vragen, wat erin zit, en wat je vraagt voordat je tekent.' },
        ]}
      />

      <Garantie />

      <Kennismaken />
    </main>
  )
}
