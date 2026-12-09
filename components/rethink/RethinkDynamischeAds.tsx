import { DonkerBlok, Kennismaken, LeesVerder, PaginaKop, Punten, Vragen, h2Stijl, tekst } from './RethinkBlokken'
import { MockupBuiten, MockupDisplay, MockupFeed } from './DynamischeAdsMockups'
import { ADTEKST } from './StevinAd'

// Pagina over dynamische ads, op Koens vraag van 9 dec 2026: buitenreclame,
// Meta en display (nieuwssite) met dezelfde Stevin-advertentie. Staat op noindex
// en niet in de sitemap tot Koen de tekst en de preview heeft goedgekeurd.
// Bewust geen platformclaims over functies of cijfers: alleen wat voor elk
// platform geldt en wat wij zelf doen (meten tot opdracht en omzet).

const DYNAMISCH = [
  {
    t: 'Per plek',
    d: 'Op straat heb je twee seconden, in de feed een veeg met je duim en op een nieuwssite een leesmoment. Formaat, kop en lengte van de tekst passen daarbij.',
  },
  {
    t: 'Per publiek',
    d: 'Een dakdekker in Breda krijgt een ander beeld en een andere kop te zien dan een installateur in Eindhoven. De boodschap blijft dezelfde.',
  },
  {
    t: 'Per moment',
    d: 'Dag en tijd, een actie die afloopt of voorraad die op raakt. Op een digitaal buitenreclamescherm kan dat per uur wisselen.',
  },
  {
    t: 'Per resultaat',
    d: 'De versie die aanvragen en opdrachten oplevert krijgt meer budget. De versie die alleen klikken oplevert krijgt minder.',
  },
]

const PLEKKEN = [
  {
    label: 'Buitenreclame',
    kop: 'Op straat lees je één zin.',
    tekst: ADTEKST.staand.kop,
    d: 'Een voorbijganger leest hooguit een korte zin. Er staat één stelling, groot, met een adres om verder te kijken.',
  },
  {
    label: 'Meta',
    kop: 'In de feed pas je de vraag aan.',
    tekst: ADTEKST.feed.kop,
    d: 'Wie scrolt, stopt bij een vraag die bij hem past. De tekst eronder geeft het bewijs en de knop vraagt om een gesprek.',
  },
  {
    label: 'Display op een nieuwssite',
    kop: 'Naast het artikel krijg je een leesmoment.',
    tekst: ADTEKST.breed.kop,
    d: 'Hier is de plek breed of juist smal, en dezelfde advertentie krijgt twee vormen. De kop blijft kort, de knop staat altijd binnen bereik.',
  },
]

const VRAGEN = [
  {
    v: 'Wat zijn dynamische ads?',
    a: 'Advertenties die niet vastliggen. Kop, beeld, tekst en formaat zijn losse onderdelen, en per plek, publiek en moment wordt de beste combinatie getoond. Wat je als bezoeker ziet hangt dus af van waar je bent en wie je bent.',
  },
  {
    v: 'Werkt dit ook buiten online?',
    a: 'Alleen op digitale buitenreclameschermen, daar kan de advertentie wisselen per tijdstip en plek. Een gedrukte poster of een vast lichtpaneel staat vast. Die krijgt dezelfde boodschap als de online versies, zodat iemand die je op straat ziet je online herkent.',
  },
  {
    v: 'Hoeveel varianten heb ik nodig?',
    a: 'Minder dan je denkt. Meer varianten betekent dat elke variant minder vertoningen krijgt, en dan leer je er niets van. Wij beginnen klein en voegen alleen iets toe als het iets te leren oplevert.',
  },
  {
    v: 'Hoe weet je welke versie werkt?',
    a: 'We kijken niet naar klikken maar naar wat eronder uitkomt: aanvraag, telefoontje, offerte, opdracht en omzet. Een versie met veel klikken en geen opdrachten verliest het van een versie met weinig klikken en veel opdrachten.',
  },
]

export default function RethinkDynamischeAds() {
  return (
    <main className="bg-white">
      <PaginaKop
        brein="alles"
        eyebrow="Dynamische ads"
        kop="Eén advertentie."
        accent="Op elke plek de juiste versie."
        knop="dynamische_ads_kop"
        lede={
          <p className="m-0">
            Dezelfde advertentie ziet er op straat, in je feed en op een nieuwssite niet hetzelfde uit. Dat hoort ook zo. Bij dynamische
            ads past de advertentie zich aan plek, publiek en moment aan, en kijken wij welke versie opdrachten oplevert.
          </p>
        }
      />

      <section className="px-6 pb-20 pt-20 sm:pt-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Drie plekken, één advertentie.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Zo ziet dezelfde Stevin-advertentie eruit langs de straat, in de feed van Meta en naast een artikel op een nieuwssite.
          </p>

          <div className="mt-12">
            <MockupBuiten />
            <PlekTekst {...PLEKKEN[0]} />
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-16">
            <div>
              <MockupFeed />
              <PlekTekst {...PLEKKEN[1]} />
            </div>
            <div>
              <MockupDisplay />
              <PlekTekst {...PLEKKEN[2]} />
            </div>
          </div>
        </div>
      </section>

      <DonkerBlok seed={61} label="Wat dynamisch betekent">
        <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-white" style={h2Stijl}>
          Wat er per advertentie verandert.
        </h2>
        <p className="m-0 mt-6 max-w-[620px] text-[18px] leading-[1.6] text-white/75">
          De boodschap blijft staan. Wat wisselt is de verpakking, en welke verpakking blijft staan bepaalt het resultaat.
        </p>
        <Punten items={DYNAMISCH} donker />
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Het gaat ons om opdrachten, niet om varianten.
          </h2>
          <p className={`m-0 mt-6 max-w-[680px] ${tekst}`}>
            Honderd versies van een advertentie maken is zo gedaan. Moeilijker is bijhouden welke versie een opdracht werd. Wij zetten
            eerst de meting goed, vertellen het platform welke aanvraag een opdracht werd en laten pas daarna varianten wisselen. Elke
            wijziging staat in een logboek, zodat je later nog weet waarom een advertentie veranderde.
          </p>
        </div>
      </section>

      <Vragen kop="Wat ondernemers ons vragen" vragen={VRAGEN} schema={false} />

      <LeesVerder
        items={[
          { label: 'Social media uitbesteden', href: '/social-media-uitbesteden', d: 'Meta, LinkedIn en TikTok door een team dat meet tot omzet.' },
          { label: 'Google Ads uitbesteden', href: '/google-ads-uitbesteden', d: 'Hetzelfde werk, voor je zoekadvertenties.' },
          { label: 'Klantcases', href: '/case-studies', d: 'Wat we voor klanten deden, met de cijfers erbij.' },
        ]}
      />

      <Kennismaken />
    </main>
  )
}

function PlekTekst({ label, kop, d }: { label: string; kop: string; tekst: string; d: string }) {
  return (
    <div className="mt-6 max-w-[560px]">
      <p className="m-0 font-display text-[12px] font-bold uppercase tracking-[0.12em] text-accent">{label}</p>
      <h3 className="m-0 mt-2 font-display text-[22px] font-bold text-primary" style={{ letterSpacing: '-0.01em', lineHeight: 1.2 }}>
        {kop}
      </h3>
      <p className={`m-0 mt-3 ${tekst}`}>{d}</p>
    </div>
  )
}
