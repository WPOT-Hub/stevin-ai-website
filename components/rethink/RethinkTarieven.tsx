import { Link } from '@/i18n/navigation'
import NodeWatermerk from './NodeWatermerk'
import { Garantie, PaginaKop } from './RethinkBlokken'

// De nieuwe /tarieven (W-535), in de stijl van de homepage. Koen, 11 okt
// 23:40: "deze pagina als volgende aanpakken", en twee pakketten zoals op de
// homepage, niet meer drie. Het opstartpakket van 1.499 is weg: overstappen
// van bureau naar zelf doen staat nu als zin onder het bureau.
//
// Volgorde, uit het corpus en page-cro: eerst het antwoord op de vraag waar de
// pagina naar heet (wat kost het), dan de keuze, dan waarom je prijs niet
// meegroeit, dan de markt (uit PR #113, W-506), dan de vragen die iemand nog
// heeft, dan een knop. Elk antwoord staat op zichzelf, zodat het ook los
// gelezen klopt (AI-zoekmachines knippen op betekenis).
//
// Bedragen gelijk aan de homepage (PRIJZEN in RethinkHome.tsx). Koen, 25 dec 2026
// (W-1059): vanaf 1.499 voor marketing en sales, vanaf 2.499 met opvolging,
// telefoon en automatisering, opstart 3.499. Geen lagere prijs meer bij
// jaarbetaling, behalve bij zelf doen (399 en 499).

const h2Stijl = { fontSize: 'clamp(30px, 3.4vw, 48px)', letterSpacing: '-0.03em', lineHeight: '1.08' } as const

const PAKKETTEN = [
  {
    id: 'bureau',
    label: 'Hier begint bijna iedereen',
    wat: 'Marketing en sales',
    prijs: 'vanaf €1.499',
    sub: 'Excl. btw. De opstart kost eenmalig €3.499.',
    punten: [
      'We doen je campagnes en verbeteren je website.',
      'We meten welke aanvraag een opdracht werd, via je CRM.',
      'We sturen bij op aanvragen en omzet, niet op klikken.',
      'Het Stevin-brein legt vanaf dag 1 elk besluit vast, met de reden erbij.',
    ],
  },
  {
    id: 'traject',
    label: 'Het hele traject',
    wat: 'Van eerste contact tot opvolging',
    prijs: 'vanaf €2.499',
    sub: 'Excl. btw. De opstart kost eenmalig €3.499.',
    punten: [
      'Alles van marketing en sales.',
      'Elke aanvraag krijgt snel antwoord, ook \'s avonds.',
      'Offertes die blijven liggen, volgen we op.',
      'We bouwen agents die het terugkerende werk van je team overnemen.',
      'Een groot bouwproject krijgt een eigen prijs, die je vooraf hoort.',
    ],
  },
  {
    id: 'zelf',
    label: 'Als het goed staat',
    wat: 'Je doet het zelf, of we zetten jouw agents aan het werk',
    prijs: 'vanaf €399',
    sub: 'Excl. btw, bij jaarbetaling. €499 als je per maand betaalt.',
    punten: [
      'Stevin ziet wat er misgaat en zet de oplossing klaar.',
      'Jij, je eigen team of jouw agents voeren het uit.',
      'Een klus toch door ons? Dan hoor je de prijs vooraf.',
      'Terug naar het bureau kan altijd.',
    ],
  },
] as const

// Koen, 11 okt: "Prijs kun je ook niet bepalen op ad spend", "Campagne van 2k
// ad spend kan moeilijker zijn dan een campagne van 10k", en "verdienen niet
// aan marge en hebben er ook niks aan als ze meer uitgeven".
const BUDGET = {
  kop: 'Je prijs groeit niet mee met je advertentiebudget.',
  alineas: [
    'Veel bureaus rekenen 10 tot 20 procent van wat je bij Google en Meta uitgeeft. Dan verdient je bureau meer zodra jij meer uitgeeft, en het is ook je bureau dat zegt hoeveel je moet uitgeven.',
    'Je budget zegt ook weinig over hoeveel werk het is. Een campagne van 2.000 euro kan lastiger zijn dan een van 10.000.',
    // Geen "vast bedrag": de prijs is vanaf en hangt af van het werk (Koen, 11 okt 23:55).
    'Wij rekenen naar het werk dat er ligt, niet naar je budget. Wat je bij Google en Meta uitgeeft, gaat naar Google en Meta.',
  ],
}

// De marktprijzen van andere bureaus (225 tot 2.000 per maand, uit PR #113)
// staan er bewust niet meer: naast "vanaf 1.499" verkoop je jezelf tegen 225,
// en het zijn prijzen van anderen die we niet kunnen nagaan (Koen, 12 okt
// 00:20). Het percentagemodel staat al in het budgetblok.
const MARKT = {
  kop: 'Vraag dit voordat je tekent',
  vragen: [
    {
      v: 'Op wiens naam staan de accounts?',
      a: 'Op jouw naam. Dat geldt ook voor de rekening bij Google en Meta.',
    },
    {
      v: 'Wanneer wordt het werk beoordeeld?',
      a: 'Pas als je hele aankoopcyclus voorbij is. Duurt het gemiddeld zes maanden voordat iemand koopt, dan zegt een oordeel na drie maanden weinig.',
    },
  ],
}

const VRAGEN = [
  {
    v: 'Waar begin ik?',
    a: 'Krijg je te weinig aanvragen, dan begin je bij marketing en sales. Komen er genoeg aanvragen binnen, maar blijven ze liggen, dan begin je bij het hele traject.',
  },
  {
    v: 'Zit mijn advertentiebudget in de prijs?',
    a: 'Nee. Je advertentiebudget betaal je rechtstreeks aan Google, Meta of een ander platform. Wij rekenen er geen marge op.',
  },
  {
    v: 'Wat kost Google Ads uitbesteden bij Stevin.AI?',
    a: 'Vanaf €1.499 per maand, excl. btw. Google Ads valt daaronder, samen met je andere kanalen, zoals Meta en je website.',
  },
  {
    v: 'Kan ik later overstappen naar zelf doen?',
    a: 'Ja. Staat alles goed, dan ga je naar vanaf €399 per maand, excl. btw, en voeren jij, je team of jouw agents het werk uit. Terug kan ook.',
  },
  {
    v: 'Wat als ik meer vestigingen of merken heb?',
    a: 'De tarieven gelden voor een bedrijf met een merk en een vestiging of webshop. Meer vestigingen, merken of webshops kosten meer. Hoeveel hoor je in de kennismaking.',
  },
]

export default function RethinkTarieven() {
  return (
    <main className="bg-white">
      {/* ── 1. ANTWOORD ── Het brein als kop met Verkoop open: omzet per bron
          (Koen, 12 okt 07:48, nodes per pagina). */}
      <PaginaKop
        brein="verkoop"
        eyebrow="Tarieven"
        kop="Wat kost het uitbesteden van je marketing?"
        knop="tarieven_kop"
        lede={
          <p className="m-0">
            Bij Stevin.AI betaal je vanaf €1.499 per maand voor marketing en sales. Nemen we ook je opvolging, telefoon en automatisering op ons,
            dan is het vanaf €2.499. Doe je het zelf, dan kan het vanaf €399. Alle bedragen zijn exclusief btw. Wat je precies betaalt hangt af van het werk, niet van je advertentiebudget. Dat budget betaal je rechtstreeks aan Google
            en Meta, en daar verdienen wij niets aan.
          </p>
        }
      />

      {/* ── 2. PAKKETTEN ── Het bureau donker en eerst: daar begint bijna
          iedereen (Koen, 11 okt: "in de regel zal iedereen onder managed
          starten, daar selecteren we op"). */}
      <section className="px-6 pb-20 pt-20 sm:pt-24" aria-label="Pakketten">
        <div className="mx-auto grid max-w-[1152px] gap-5 lg:grid-cols-3">
          {PAKKETTEN.map((p, i) => {
            const donker = i === 0
            return (
              <article
                key={p.id}
                className={`flex flex-col rounded-[14px] p-7 sm:p-9 ${
                  donker ? 'bg-primary text-white' : 'border border-border bg-white text-primary'
                }`}
              >
                <p className={`m-0 font-display text-[12px] font-bold uppercase tracking-[0.12em] ${donker ? 'text-accent' : 'text-accent'}`}>
                  {p.label}
                </p>
                <h2
                  className="m-0 mt-4 text-balance font-display font-extrabold"
                  style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', letterSpacing: '-0.02em', lineHeight: '1.2' }}
                >
                  {p.wat}
                </h2>
                <p className="m-0 mt-5 font-display">
                  <span className="font-extrabold" style={{ fontSize: 'clamp(30px, 2.8vw, 36px)', letterSpacing: '-0.03em' }}>
                    {p.prijs}
                  </span>{' '}
                  <span className={`whitespace-nowrap text-[15px] font-medium ${donker ? 'text-white/60' : 'text-muted'}`}>per maand</span>
                </p>
                <p className={`m-0 mt-2 text-[14px] leading-snug ${donker ? 'text-white/60' : 'text-muted'}`}>{p.sub}</p>
                <ul className={`m-0 mt-7 list-none space-y-3 border-t p-0 pt-6 ${donker ? 'border-white/12' : 'border-border'}`}>
                  {p.punten.map((pt) => (
                    <li key={pt} className={`flex gap-3 text-[16px] leading-[1.5] ${donker ? 'text-white/80' : 'text-[#2A3A54]'}`}>
                      <span
                        className={`mt-[9px] inline-block h-1.5 w-1.5 shrink-0 rounded-full ${donker ? 'bg-accent' : 'bg-accent'}`}
                        aria-hidden="true"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
                {/* Koen, 19 nov 2026: vanaf 399 staat op de wachtlijst. */}
                {p.id === 'zelf' && (
                  <div className="mt-auto pt-8">
                    <Link
                      href="/wachtlijst"
                      data-cta="tarieven_wachtlijst"
                      className="inline-flex items-center rounded-lg bg-accent px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-accent/90"
                    >
                      Zet me op de wachtlijst
                    </Link>
                  </div>
                )}
              </article>
            )
          })}
        </div>
        <div className="mx-auto mt-8 flex max-w-[1152px] justify-center">
          <Link
            href="/kennismaking"
            data-cta="tarieven_pakketten"
            data-open-kennismaking=""
            className="inline-flex items-center rounded-lg bg-accent px-7 py-3.5 font-display text-[15px] font-bold text-white transition-[filter] hover:brightness-110"
          >
            Plan een kennismaking
          </Link>
        </div>
      </section>

      {/* ── 3. BUDGET ── */}
      <section className="relative overflow-hidden bg-primary px-6 text-white" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <NodeWatermerk seed={41} thema="donker" />
        <div className="relative mx-auto max-w-[1152px]">
          <h2 className="m-0 font-display font-extrabold text-white" style={{ ...h2Stijl, maxWidth: '18ch' }}>
            {BUDGET.kop}
          </h2>
          <div className="mt-8 max-w-[680px] space-y-5">
            {BUDGET.alineas.map((a, i) => (
              <p key={a} className={`m-0 text-[18px] leading-[1.6] ${i === BUDGET.alineas.length - 1 ? 'text-white' : 'text-white/75'}`}>
                {a}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. MARKT ── */}
      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 72 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 text-balance font-display font-extrabold text-primary" style={h2Stijl}>
            {MARKT.kop}
          </h2>
          <dl className="m-0 mt-8 border-t border-border">
            {MARKT.vragen.map((q) => (
              <div key={q.v} className="grid gap-1.5 border-b border-border py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8">
                <dt className="font-display text-[17px] font-bold text-primary">{q.v}</dt>
                <dd className="m-0 text-[16px] leading-[1.55] text-[#2A3A54]">{q.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Garantie />

      {/* ── 5. VRAGEN ── */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 font-display font-extrabold text-primary" style={{ ...h2Stijl, fontSize: 'clamp(26px, 2.6vw, 36px)' }}>
            Vragen over de prijs
          </h2>
          <div className="mt-6 border-t border-border">
            {VRAGEN.map((q) => (
              <details key={q.v} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[17px] font-bold text-primary [&::-webkit-details-marker]:hidden">
                  {q.v}
                  <span className="shrink-0 text-[22px] font-normal text-muted transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="m-0 max-w-[680px] pb-6 text-[16px] leading-[1.6] text-[#2A3A54]">{q.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. KENNISMAKEN ── zelfde slot als de homepage. */}
      <section id="kennismaken" className="relative overflow-hidden scroll-mt-24 bg-primary px-6 text-white" style={{ paddingTop: 112, paddingBottom: 112 }}>
        <NodeWatermerk seed={97} thema="donker" />
        <div className="relative mx-auto max-w-[880px] text-center">
          <h2 className="m-0 font-display font-extrabold text-white" style={h2Stijl}>
            Wat zouden wij bij jou als eerste doen?
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[18px] leading-[1.6] text-white/75">
            Dat hoor je in een half uur. Past het niet, dan zeggen we dat ook.
          </p>
          <div className="mt-9 flex justify-center">
            <Link
              href="/kennismaking"
              data-cta="kennismaking"
              data-open-kennismaking=""
              className="inline-flex items-center rounded-lg bg-accent px-7 py-3.5 font-display text-[15px] font-bold text-white transition-[filter] hover:brightness-110"
            >
              Plan een kennismaking
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
