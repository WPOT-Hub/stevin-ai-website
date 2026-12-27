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
    a: 'Vanaf €1.499 per maand, excl. btw. Daarbovenop komt je advertentiebudget, dat je rechtstreeks aan Google betaalt vanaf je eigen account. Wij rekenen er geen marge op. Wat je precies betaalt hangt af van het werk, niet van je budget.',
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

      <Kosten kop="Google Ads en SEA uitbesteden: de kosten." kanaal="Google Ads" />

      <Vragen kop="Wat ondernemers ons vragen" vragen={VRAGEN} />

      <LeesVerder
        items={[
          { label: 'Klantcase: Hans Schepers Stoffering', href: '/case-studies/hans-schepers', d: 'Bijna drie keer zoveel aanvragen, voor het werk dat hij het liefst doet.' },
          { label: 'Klantcase: Sterker Witgoed', href: '/case-studies/sterker-witgoed', d: 'Advertentiegeld ging naar de verkeerde klikken. Dat hebben we rechtgezet.' },
          { label: 'Google Ads-conversies meten', href: '/blog/google-ads-conversies-meten', d: 'Vier fouten die je cijfers waardeloos maken, en hoe je ze nakijkt.' },
          { label: 'Wat kost Google Ads uitbesteden?', href: '/blog/wat-kost-google-ads-uitbesteden', d: 'Wat bureaus vragen, wat erin zit, en wat je vraagt voordat je tekent.' },
        ]}
      />

      <Garantie />

      <Kennismaken />
    </main>
  )
}
