import { ChevronRight } from 'lucide-react'
import { DonkerBlok, Garantie, Kennismaken, Knop, PaginaKop, Punten, h2Stijl, tekst } from './RethinkBlokken'

// De nieuwe /platform, "Zo werkt Stevin" (W-535), in de stijl van de homepage.
// Tekst uit de oude pagina (W-042, getoetst aan draaiende code) en de lagen
// die op de homepage zijn bewaard "voor Zo werkt Stevin". Ingekort, niet
// opnieuw geschreven.
//
// Weg: het blok "En dit doet het expres niet" ("er loopt geen enkele opdracht
// van ons systeem naar Google of Meta"). Dat spreekt de homepage tegen, waar we
// agents bouwen die het werk doen. Ook weg: de scriptdemo (de homepage heeft
// er al een) en de diagnose als verplichte eerste stap. 12 okt (Koen: "zeggen
// we niet veel te veel hier weer?"): ook de drie punten, de zeven lagen (staan
// in het brein) en de principes eraf.



// Omzet is waar we op sturen en blijft het enige blauwe vakje. Referenties komt
// erna, zonder nadruk (Koen, 27 dec 2026).
const KETEN = ['Klikken', 'Aanvragen', 'Telefoontjes', 'Offertes', 'Opdrachten', 'Omzet', 'Referenties']
const NADRUK = 'Omzet'

const LADDER = [
  { t: 'Op jouw naam', d: 'Je accounts staan op naam van je eigen bedrijf.' },
  { t: 'Meting', d: 'Je telt aanvragen, geen klikken.' },
  { t: 'Een bron', d: 'Je kijkt naar één cijfer, niet naar vier dashboards die elkaar tegenspreken.' },
  { t: 'Geheugen', d: 'Het Stevin-brein begint op dag 1. Wat vorig jaar werkte, weten we volgend jaar nog.' },
  { t: 'Automatiseren', d: 'Wat elke week hetzelfde gaat, gaat voortaan vanzelf.' },
  { t: 'AI', d: 'Pas als de rest klopt, maakt AI je sneller in plaats van duurder.' },
]

// Pijlermodel uit de huisstijlgids (8 dec 2026, Koen: "lijkt me goed"): vier
// pijlers als trechter met Retention als staart, het Stevin-brein (automation, agents en kennis) eronder.
// Agentsregels alleen waar dat nu al voor klanten draait (Engagement: opvolging
// en vaknieuws, Performance: bewaking). Brand en Retention krijgen er pas een als
// het live is.
const PIJLERS = [
  { n: 'Brand', s: 'gekend worden', d: 'Ze kennen je al voordat ze je nodig hebben. Je meet bereik.', bg: 'bg-primary text-white', w: 'sm:w-full' },
  { n: 'Engagement', s: 'warm houden', d: 'Je blijft in beeld tot ze willen kopen. Je meet wie terugkomt.', a: 'Volgen aanvragen op en schrijven vaknieuws.', bg: 'bg-accent text-white', w: 'sm:w-[86%]' },
  { n: 'Performance', s: 'gevonden en gekozen', d: 'Als ze zoeken, vinden en kiezen ze jou. Je meet aanvragen en omzet.', a: 'Bewaken campagnes en budget, dag en nacht.', bg: 'border-2 border-border bg-white text-primary', w: 'sm:w-[72%]' },
  { n: 'Retention', s: 'terugkomen', d: 'Ze komen terug, en nemen anderen mee. Je meet herhaalaankopen.', bg: 'bg-primary text-white', w: 'sm:w-[92%]', staart: true },
  { n: 'Stevin-brein', s: 'automation, agents en kennis', d: 'Onder alle vier. Het verbindt je data, en agents doen het werk dat uren kost.', bg: 'bg-[#E2EEFF] text-primary', w: 'sm:w-full' },
]

function Pijlers() {
  return (
    <section className="px-6" style={{ paddingTop: 32, paddingBottom: 104 }}>
      <div className="mx-auto max-w-[1152px]">
        <h2 className="m-0 max-w-[20ch] kop text-primary" style={h2Stijl}>
          Vier pijlers, een brein eronder.
        </h2>
        <ol className="m-0 mt-12 grid list-none gap-4 p-0">
          {PIJLERS.map((p) => (
            <li key={p.n} className={`grid items-center gap-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:gap-10 ${p.staart ? 'mt-6' : ''}`}>
              <div className={`mx-auto flex w-full flex-col items-center justify-center rounded-xl px-6 py-6 text-center ${p.bg} ${p.w}`}>
                <span className="font-display text-[22px] font-extrabold uppercase leading-none" style={{ letterSpacing: '-0.02em' }}>{p.n}</span>
                <span className="mt-1.5 text-[14px] opacity-75">{p.s}</span>
              </div>
              <div>
                <p className={`m-0 ${tekst}`}>{p.d}</p>
                {p.a ? (
                  <p className="m-0 mt-2 flex items-baseline gap-3 text-[16px] leading-[1.5] text-primary">
                    <span aria-hidden="true" className="relative -top-1 inline-block h-[3px] w-4 flex-none bg-accent" />
                    <span><b className="font-display">Agents:</b> {p.a}</span>
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

// Tweede deur naast marketing en sales (Koen, 27 dec 2026: "ai native bouwen", "Dat is
// wel maatwerk"). Het voorbeeld is Stevin zelf: bij klanten is de gewonnen tijd
// nog niet gemeten, dus hier geen uren en geen klantnaam.
function OokBouwen() {
  return (
    <section className="bg-surface px-6" style={{ paddingTop: 104, paddingBottom: 104 }} aria-labelledby="ook-bouwen">
      <div className="mx-auto grid max-w-[1152px] gap-8 lg:grid-cols-2 lg:gap-16">
        <h2 id="ook-bouwen" className="m-0 max-w-[14ch] kop text-primary" style={h2Stijl}>
          Ook buiten marketing en sales{' '}
          <span className="kop-rust">bouwen we agents voor je.</span>
        </h2>
        <div className={`grid max-w-[560px] gap-6 ${tekst}`}>
          <p className="m-0">
            Zit je &rsquo;s avonds nog planningen te maken of bonnetjes uit te zoeken? Je hoeft niet te weten wat AI voor je kan doen.
            Vertel ons welk werk je avonden kost, dan bouwen we een agent die het voor je klaarzet. Jij kijkt het na en beslist.
          </p>
          <p className="m-0">
            Zo werken we zelf ook. Onze agents bewaken campagnes, zetten facturen klaar en houden bij wat we met klanten afspreken. Zo
            weten we wat werkt, en wat je beter zelf blijft doen.
          </p>
          <p className="m-0">
            Het is maatwerk. We zoeken eerst samen uit welk werk je de meeste tijd kost. Daarna krijg je een voorstel met een prijs.
          </p>
          <div className="pt-2">
            <Knop cta="platform_ook_bouwen" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default function RethinkPlatform() {
  return (
    <main className="bg-white">
      <PaginaKop
        brein="alles"
        eyebrow="Zo werkt Stevin"
        kop="Je ziet het vandaag."
        accent="Niet pas in de maandrapportage."
        lede={
          <p className="m-0">
            Vier weken doorbetalen op een campagne die al drie weken stukloopt. Dat is wat te laat kijken kost. Stevin ziet het dezelfde
            dag, zegt erbij waarom het uitmaakt, en legt vast wat je ermee deed.
          </p>
        }
      />

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[18ch] kop text-primary" style={h2Stijl}>
            Het gaat ons om opdrachten,{' '}
            <span className="kop-rust">niet om klikken.</span>
          </h2>
          <ol className="m-0 mt-10 flex list-none flex-wrap items-center gap-x-2 gap-y-3 p-0" aria-label="Van klik tot referentie">
            {KETEN.map((k, i) => (
              <li key={k} className="flex items-center gap-2">
                <span
                  className={`rounded-full border px-4 py-2 font-display text-[15px] font-bold ${
                    k === NADRUK ? 'border-accent bg-accent text-white' : 'border-border bg-surface text-primary'
                  }`}
                >
                  {k}
                </span>
                {i < KETEN.length - 1 ? <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" /> : null}
              </li>
            ))}
          </ol>
          <div className={`mt-10 max-w-[680px] space-y-5 ${tekst}`}>
            <p className="m-0">Jij laat weten welke aanvraag een opdracht werd. Zo zien we samen wat een campagne je oplevert.</p>
          </div>
        </div>
      </section>

      <Pijlers />

      <OokBouwen />

      <DonkerBlok seed={41} label="De volgorde">
        <h2 className="m-0 max-w-[20ch] kop text-white" style={h2Stijl}>
          Wat er moet kloppen{' '}
          <span className="kop-rust">voordat AI iets voor je kan betekenen.</span>
        </h2>
        <ol className="m-0 mt-10 grid list-none gap-x-10 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {LADDER.map((s, i) => (
            <li key={s.t} className="border-t border-white/12 pt-5">
              <p className="m-0 font-display text-[13px] font-bold text-accent">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="m-0 mt-2 font-display text-[18px] font-bold text-white">{s.t}</h3>
              <p className="m-0 mt-2.5 text-[16px] leading-[1.55] text-white/70">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-10 max-w-[620px] text-[18px] leading-[1.6] text-white">Elk traject begint ergens anders. De basis moet wel kloppen, want pas dan heeft AI zin.</p>
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 32 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] kop text-primary" style={h2Stijl}>
            Wat je van ons krijgt
          </h2>
          <Punten
            kolommen={3}
            items={[
              { t: 'Eigen ontwikkelteam, versterkt met AI', d: 'Wat we inzetten bouwen we zelf, en AI doet het werk dat zich herhaalt. Zo blijft er tijd over voor wat jouw bedrijf nodig heeft.' },
              { t: 'Geen gemiste aanvraag, ook buiten kantooruren', d: 'Formulier, telefoon en chat komen samen. Ook als niemand kan opnemen, is er iemand die de vraag aanneemt.' },
              { t: 'Gestuurd op opdrachten, niet op klikken', d: 'Jij laat weten welke aanvraag een opdracht werd, en daar sturen we op bij.' },
            ]}
          />
        </div>
      </section>

      <Garantie />

      <Kennismaken />
    </main>
  )
}
