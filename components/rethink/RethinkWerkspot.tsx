import { Link } from '@/i18n/navigation'
import { DonkerBlok, Garantie, Kennismaken, LeesVerder, PaginaKop, Punten, Vragen, h2Stijl, tekst } from './RethinkBlokken'
import WerkspotRekensom from './WerkspotRekensom'
import { BRANCHES, STEVIN_PAKKET_JAAR, WERKSPOT_LEADPRIJS, type Branche } from '@/data/werkspot-alternatief'

// W-973: /werkspot-alternatief/<branche>. Kern van Koen, 4 dec 2026: ondernemers
// kopen leads bij Werkspot omdat het zekerheid geeft, maar ze bouwen niet aan
// hun eigen merk. De pagina erkent de zekerheid, laat de bezoeker uitrekenen wat
// een gewonnen opdracht kost, en beantwoordt de zekerheid met de garantie.
//
// Wat Werkspot zelf zegt (FAQ, bijgewerkt 24-08-2026, gelezen 4 dec 2026): je
// betaalt de lead zodra de klant bij wederzijdse interesse zijn gegevens deelt,
// de prijs verschilt per opdracht, staat vooraf vast en ligt tussen 3 en 75 euro,
// en de inkomsten uit opdrachten dekken na verloop van tijd alle leadkosten.
// NIET nagekeken: hoeveel bedrijven dezelfde aanvraag krijgen (Werkspot noemt
// geen aantal, bureaus noemen 3 tot 5 zonder bron).

const WAT_WE_DOEN = [
  {
    t: '1. Bekend worden',
    d: 'Mensen in je regio kennen je naam al voordat ze je nodig hebben. Met advertenties op Google, Facebook en Instagram, en een Google-profiel dat klopt.',
  },
  {
    t: '2. Vergeleken worden',
    d: 'Iemand legt drie vakmensen naast elkaar. Wie de beste reviews heeft, foto\'s van echt werk en een duidelijke prijsindicatie, wint. Dat zetten we op je site en je profiel.',
  },
  {
    t: '3. Gekozen worden',
    d: 'Bellen, appen of een formulier: elke aanvraag komt op een plek binnen en krijgt snel antwoord. Wie een dag moet wachten, belt een ander.',
  },
  {
    t: '4. Terugkomen',
    d: 'Een tevreden klant belt je weer voor de volgende klus. We sturen op het goede moment vanzelf een berichtje, zoals een onderhoudsherinnering.',
  },
  {
    t: '5. Doorvertellen',
    d: 'Na elke klus krijgt je klant vanzelf een appje of mail met de vraag om een review, met een directe link. Je score groeit zonder dat jij eraan hoeft te denken.',
  },
]

export default function RethinkWerkspot({ branche }: { branche: Branche }) {
  const VRAGEN = [
    {
      v: 'Is Werkspot dan slecht?',
      a: `Nee. Werkspot levert ${branche.naam} aanvragen en je betaalt pas als de klant zijn gegevens deelt. Dat is een logische manier om werk te krijgen. Het gaat om wat je er na een jaar aan overhoudt. Reviews op Werkspot staan op Werkspot.`,
    },
    {
      v: 'Is Stevin.AI een ander leadplatform?',
      a: 'Nee. Wij verkopen geen aanvragen. We zetten je eigen advertenties, je Google-profiel en je site zo neer dat aanvragen bij jou binnenkomen, en we meten welke daarvan een opdracht werden. Wat je opbouwt staat op jouw naam.',
    },
    {
      v: 'Moet ik stoppen met Werkspot?',
      a: 'Nee, niet meteen. Stop pas als een eigen kanaal aanvragen levert, zodat je agenda niet leeg komt. De rekensom laat zien hoeveel opdrachten dat per maand moeten zijn.',
    },
    {
      v: 'Hoe snel levert een eigen kanaal iets op?',
      a: 'Langzamer dan een gekochte lead. Advertenties kunnen binnen enkele weken aanvragen geven. Vindbaarheid in Google en reviews bouw je over maanden. Laat het de eerste maanden naast Werkspot lopen.',
    },
    {
      v: 'Wat als het niet werkt?',
      a: 'Dan betaal je na de eerste maand niet voor die maand. Het maandbedrag van de eerste maand, niet de opstartkosten en niet het advertentiebudget. Stoppen kan altijd en je neemt je accounts en data mee, want die staan op jouw naam.',
    },
    {
      v: 'Waarom zouden jullie dit voor mij doen?',
      a: 'Wij verdienen aan het pakket, niet aan elke aanvraag. Je betaalt geen percentage van je advertentiebudget en niet per lead. Je advertentiebudget gaat rechtstreeks naar Google of Meta, en wij rekenen er geen marge op.',
    },
  ]

  return (
    <main className="bg-white">
      <PaginaKop
        brein="alles"
        eyebrow={`Werkspot alternatief voor ${branche.naam}`}
        kop="Werkspot geeft je aanvragen."
        accent="Wij bouwen je naam."
        knop="werkspot_kop"
        lede={
          <p className="m-0">
            Een lead kopen geeft zekerheid. Er komen telefoonnummers binnen, elke maand. Maar stop je met betalen, dan stopt het ook.
            Na een jaar heb je geen eigen plek in Google, geen reviews op je eigen naam en geen lijst met klanten die jou kennen. Reken
            hieronder met je eigen cijfers uit wat een gewonnen opdracht je nu kost, en wat een eigen kanaal moet opleveren om goedkoper te zijn.
          </p>
        }
      />

      <section className="px-6 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Waarom ondernemers leads kopen.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Je weet vooraf wat een lead kost en je betaalt pas als de klant zijn gegevens deelt. Werkspot zegt zelf dat de opbrengst van de
            klussen die je uitvoert na verloop van tijd al je leadkosten dekt, ook van de leads die niets werden. Dat is zekerheid, en voor
            {' '}
            {branche.een} met een volle agenda is dat een goede reden.
          </p>
          <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
            Of het bij jou klopt, zie je in je eigen cijfers. De rekensom gebruikt alleen jouw getallen.
          </p>
        </div>
      </section>

      <section className="px-6" style={{ paddingTop: 80, paddingBottom: 96 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Wat kost een gewonnen opdracht?
          </h2>
          <WerkspotRekensom voorbeeld={branche.voorbeeld} />
          <p className="m-0 mt-10 max-w-[680px] text-[14px] leading-[1.55] text-[#5A6A85]">
            Werkspot publiceert een bandbreedte van {WERKSPOT_LEADPRIJS.van} tot {WERKSPOT_LEADPRIJS.tot} euro per lead (FAQ van Werkspot,
            bijgewerkt op 24 augustus 2026, gelezen op {WERKSPOT_LEADPRIJS.gelezen}). De prijs verschilt per opdracht en staat vast zodra je
            reageert. Een prijs per vak publiceren ze niet. De pakketprijs van Stevin.AI van {STEVIN_PAKKET_JAAR} euro per maand is exclusief
            btw en geldt bij een jaarcontract.
          </p>
        </div>
      </section>

      <section className="px-6" style={{ paddingBottom: 96 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Geen ander leadplatform.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Je betaalt ons niet per aanvraag en niet per klik. Je betaalt een vast bedrag per maand, en je advertentiebudget gaat
            rechtstreeks naar Google of Meta, vanaf je eigen account. Wij beloven geen aantal aanvragen. De rekensom laat zien hoeveel
            opdrachten een eigen kanaal moet opleveren om voor jou uit te kunnen, en de eerste maand is op ons risico.
          </p>
        </div>
      </section>

      <section className="px-6" style={{ paddingBottom: 96 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Wat we voor je doen, van eerste keer gezien tot doorverteld.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Werkspot zit alleen bij stap 3. Wij regelen de hele weg, en automatiseren wat elke keer hetzelfde gaat.
          </p>
          <Punten items={WAT_WE_DOEN} kolommen={3} />
        </div>
      </section>

      <DonkerBlok seed={53} label="Je eigen naam">
        <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-white" style={h2Stijl}>
          Wat je na een jaar zelf in handen hebt.
        </h2>
        <p className="m-0 mt-6 max-w-[620px] text-[18px] leading-[1.6] text-white/75">
          Mensen die {branche.zoekt} willen laten doen, zoeken eerst zelf en kijken dan naar ervaringen. Wie daar met een eigen naam staat,
          hoeft niet per aanvraag te betalen.
        </p>
        <Punten items={branche.eigenKanaal} donker kolommen={3} />
      </DonkerBlok>

      <Garantie />

      <section className="px-6" style={{ paddingTop: 80 }}>
        <div className="mx-auto max-w-[1152px]">
          <p className={`m-0 max-w-[680px] ${tekst}`}>
            Zekerheid was de reden om leads te kopen. Het risico van de eerste maand nemen wij. Wat een pakket verder inhoudt en
            wat het kost, staat op{' '}
            <Link href="/tarieven" className="font-semibold text-accent underline-offset-4 hover:underline">
              Tarieven
            </Link>
            .
          </p>
        </div>
      </section>

      <Vragen kop="Wat ondernemers ons hierover vragen" vragen={VRAGEN} />

      <LeesVerder
        items={[
          branche.case,
          ...BRANCHES.filter((b) => b.slug !== branche.slug).map((b) => ({
            label: `Werkspot alternatief voor ${b.naam}`,
            href: `/werkspot-alternatief/${b.slug}`,
            d: 'Dezelfde rekensom, met voorbeeldgetallen voor dit vak.',
          })),
        ]}
      />

      <Kennismaken
        kop="Reken je cijfers samen met ons door."
        zin="Neem je laatste Werkspot-factuur mee. In een half uur zie je wat een opdracht je kost en wat een eigen kanaal zou moeten opleveren. Past het niet, dan zeggen we dat."
      />
    </main>
  )
}
