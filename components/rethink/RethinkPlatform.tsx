import { ChevronRight } from 'lucide-react'
import { DonkerBlok, Garantie, Kennismaken, PaginaKop, Punten, h2Stijl, tekst } from './RethinkBlokken'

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



const KETEN = ['Klikken', 'Aanvragen', 'Telefoontjes', 'Offertes', 'Opdrachten', 'Omzet']

const LADDER = [
  { t: 'Op jouw naam', d: 'Je kunt morgen overstappen en neemt alles mee.' },
  { t: 'Meting', d: 'Je telt aanvragen, geen klikken.' },
  { t: 'Een bron', d: 'Je kijkt naar één cijfer, niet naar vier dashboards die elkaar tegenspreken.' },
  { t: 'Geheugen', d: 'Wat vorig jaar werkte, weten we volgend jaar nog.' },
  { t: 'Automatiseren', d: 'Wat elke week hetzelfde gaat, gaat voortaan vanzelf.' },
  { t: 'AI', d: 'Pas als de rest klopt, maakt AI je sneller in plaats van duurder.' },
]

// Pijlermodel volgens huisstijlgids p.15 (9 dec 2026, Koen: "jezus, wat mooi"): de vier
// pijlers als lijst met haarlijnen, het Stevin-brein in de logoblokken half uit beeld.
// Vervangt de trechter met gekleurde blokken. Agentsregels alleen waar dat nu al voor
// klanten draait (Engagement: opvolging en vaknieuws, Performance: bewaking).
const PIJLERS = [
  { nr: '01', l: 'Touch', n: 'Brand', d: 'Ze kennen je al voordat ze je nodig hebben. Je meet bereik.' },
  { nr: '02', l: 'Tell', n: 'Engagement', d: 'Je blijft in beeld tot ze willen kopen. Je meet wie terugkomt.', a: 'Volgen aanvragen op en schrijven vaknieuws.' },
  { nr: '03', l: 'Sell', n: 'Performance', d: 'Als ze zoeken, vinden en kiezen ze jou. Je meet aanvragen en omzet.', a: 'Bewaken campagnes en budget, dag en nacht.' },
  { nr: '04', l: 'Care', n: 'Retention', d: 'Ze komen terug, en nemen anderen mee. Je meet herhaalaankopen.' },
]

function BreinTekst() {
  return (
    <>
      <p className="m-0 font-display text-[12px] font-bold uppercase tracking-[0.12em]">Onder alle vier</p>
      <p className="m-0 mt-2 font-display text-[34px] font-extrabold uppercase leading-none" style={{ letterSpacing: '-0.03em' }}>
        Stevin-brein
      </p>
      <p className="m-0 mt-3 max-w-[30ch] text-[16px] leading-[1.5]">Het verbindt je data, en agents doen het werk dat uren kost.</p>
    </>
  )
}

// Logoblokken in de logoverhouding (blok 30 x 14, tweede blok 6 opzij en 20 omlaag), half uit beeld.
const BLOK_W = 680
const BLOK_H = Math.round((BLOK_W * 14) / 30)
const STAP_X = Math.round((BLOK_W * 6) / 30)
const STAP_Y = Math.round((BLOK_W * 20) / 30)
const HOEK = Math.round((BLOK_W * 4) / 30)
const UIT_BEELD = 260

function Pijlers() {
  return (
    <section className="relative overflow-hidden px-6" style={{ paddingTop: 32, paddingBottom: 104 }}>
      <div className="mx-auto max-w-[1152px]">
        <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
          Vier pijlers, een brein eronder.
        </h2>
        <ol className="m-0 mt-12 list-none border-b border-border p-0 min-[1440px]:mr-[460px]">
          {PIJLERS.map((p) => (
            <li key={p.n} className="grid gap-3 border-t border-border py-6 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-10">
              <div>
                <p className="m-0 font-display text-[12px] font-bold uppercase tracking-[0.12em] text-accent">
                  {p.nr} {p.l}
                </p>
                <p className="m-0 mt-1 font-display text-[30px] font-extrabold uppercase leading-none text-primary sm:text-[34px]" style={{ letterSpacing: '-0.03em' }}>
                  {p.n}
                </p>
              </div>
              <div>
                <p className={`m-0 ${tekst}`}>{p.d}</p>
                {p.a ? (
                  <p className="m-0 mt-1.5 text-[16px] leading-[1.5] text-muted">
                    <b className="font-display text-primary">Agents:</b> {p.a}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 max-w-[560px] [container-type:inline-size] min-[1440px]:hidden">
          <div className="flex aspect-[30/14] items-center bg-accent px-9 py-8 text-white" style={{ borderRadius: 'calc(100cqw * 4 / 30)' }}>
            <div>
              <BreinTekst />
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute hidden min-[1440px]:block" style={{ right: -UIT_BEELD, bottom: 80 - BLOK_H, width: BLOK_W + STAP_X, height: STAP_Y + BLOK_H }}>
        <div className="absolute left-0 top-0 bg-accent" style={{ width: BLOK_W, height: BLOK_H, borderRadius: HOEK }} />
        <div className="absolute bg-accent" style={{ left: STAP_X, top: STAP_Y, width: BLOK_W, height: BLOK_H, borderRadius: HOEK }} />
      </div>
      <div className="absolute hidden flex-col justify-center text-white min-[1440px]:flex" style={{ right: 0, bottom: 80 + STAP_Y - BLOK_H, width: BLOK_W + STAP_X - UIT_BEELD, height: BLOK_H, paddingLeft: 56, paddingRight: 32 }}>
        <BreinTekst />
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
          <h2 className="m-0 max-w-[18ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Het gaat ons om opdrachten, niet om klikken.
          </h2>
          <ol className="m-0 mt-10 flex list-none flex-wrap items-center gap-x-2 gap-y-3 p-0" aria-label="Wat we meten">
            {KETEN.map((k, i) => (
              <li key={k} className="flex items-center gap-2">
                <span
                  className={`rounded-full border px-4 py-2 font-display text-[15px] font-bold ${
                    i === KETEN.length - 1 ? 'border-accent bg-accent text-white' : 'border-border bg-surface text-primary'
                  }`}
                >
                  {k}
                </span>
                {i < KETEN.length - 1 ? <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" /> : null}
              </li>
            ))}
          </ol>
          <div className={`mt-10 max-w-[680px] space-y-5 ${tekst}`}>
            <p className="m-0">We meten door tot omzet.</p>
          </div>
        </div>
      </section>

      <Pijlers />

      <DonkerBlok seed={41} label="De volgorde">
        <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-white" style={h2Stijl}>
          Wat er moet kloppen voordat AI iets voor je kan betekenen.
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
        <p className="m-0 mt-10 max-w-[620px] text-[18px] leading-[1.6] text-white">We beginnen altijd bij de basis. Pas als die klopt, heeft AI zin.</p>
      </DonkerBlok>

      <section className="px-6" style={{ paddingTop: 104, paddingBottom: 32 }}>
        <div className="mx-auto max-w-[1152px]">
          <h2 className="m-0 max-w-[20ch] font-display font-extrabold text-primary" style={h2Stijl}>
            Wat je van ons krijgt
          </h2>
          <Punten
            kolommen={3}
            items={[
              { t: 'Eigen ontwikkelteam, versterkt met AI', d: 'Wat we inzetten bouwen we zelf, en AI doet het werk dat zich herhaalt. Zo blijft er tijd over voor wat jouw bedrijf nodig heeft.' },
              { t: 'Geen gemiste aanvraag, ook buiten kantooruren', d: 'Formulier, telefoon en chat komen samen. Ook als niemand kan opnemen, is er iemand die de vraag aanneemt.' },
              { t: 'Gestuurd op opdrachten, niet op klikken', d: 'We volgen elke aanvraag tot offerte, opdracht en omzet, en sturen daarop bij.' },
            ]}
          />
        </div>
      </section>

      <Garantie />

      <Kennismaken />
    </main>
  )
}
