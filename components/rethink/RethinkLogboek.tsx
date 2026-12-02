import { Clock, RotateCcw, ShieldCheck, FileCheck2 } from 'lucide-react'
import { h2Stijl, tekst } from './RethinkBlokken'

// Voorbeeldlogboek op /platform (W-964, 2 dec 2026, Koen: "dit moet ook op onze
// website"). Opbouw en toon volgen een echt klantlogboek, de inhoud is
// een geanonimiseerde dag uit een echte start (Koen 2 dec: een lead, nog
// geen klant, dus zonder naam). Geen echte namen,
// bedragen, ordernummers, account- of advertentie-ID's, en geen namen van
// interne tools of AI-modellen.

type Regel = {
  tijd: string
  kanaal: string
  soort: string
  wat: string
  go: string
  bewijs: string
  terug: string
}

const REGELS: Regel[] = [
  {
    tijd: '12:00',
    kanaal: 'Website',
    soort: 'Meting',
    wat: 'Nameting na het herstel door de klant. De cookiebanner staat weer in beeld en de oude adressen geven geen foutpagina meer. Ze tonen nu wel allemaal de homepage in plaats van een echte omleiding, en de meting ontvangt weer bezoeken.',
    go: 'Geen wijziging, de klant loste het zelf op',
    bewijs: 'Adressen opgehaald zoals een zoekmachine dat doet, en de live metingen bekeken',
    terug: 'Niet nodig',
  },
  {
    tijd: '10:24',
    kanaal: 'Appje',
    soort: 'Bericht',
    wat: 'Bericht aan de eigenaar: nieuwe site gezien, de cookiebanner komt niet in beeld, oude adressen geven een foutpagina aan Google, ook de pagina van de advertentie. Aanbod om mee te kijken.',
    go: 'Oprichter, "ja stel dat appje op", door hem zelf verstuurd',
    bewijs: 'Bericht vastgelegd in het klantdossier',
    terug: 'Niet nodig',
  },
  {
    tijd: '09:31',
    kanaal: 'Website en meting',
    soort: 'Meting',
    wat: 'De klant had twee dagen eerder een nieuwe site gekregen. Gecontroleerd: de cookiebanner werd geblokkeerd omdat het domein niet was aangemeld, alle adressen behalve de homepage gaven een foutpagina, en het aantal bezoeken in de meting zakte van 28 naar 1 per dag. Niets aangeraakt: er was nog geen toegang tot het advertentie-account.',
    go: 'Oprichter, "check effe ads etc"',
    bewijs: 'Cijfers uit de analytics en adressen opgehaald zoals een zoekmachine dat doet',
    terug: 'Geen wijziging',
  },
]

const SOORT_STIJL: Record<string, string> = {
  Wijziging: 'bg-accent/10 text-accent',
  Besluit: 'bg-[#0A1628]/8 text-primary',
  Meting: 'bg-surface text-[#2A3A54]',
  Bericht: 'bg-surface text-[#2A3A54]',
}

function Veld({ icoon: Icoon, label, children }: { icoon: typeof Clock; label: string; children: string }) {
  return (
    <div className="min-w-0">
      <p className="m-0 flex items-center gap-1.5 font-display text-[12px] font-bold uppercase tracking-[0.1em] text-muted">
        <Icoon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
        {label}
      </p>
      <p className="m-0 mt-1.5 text-[15px] leading-[1.45] text-[#2A3A54]">{children}</p>
    </div>
  )
}

export default function RethinkLogboek() {
  return (
    <section className="bg-white px-6" style={{ paddingTop: 104, paddingBottom: 32 }}>
      <div className="mx-auto max-w-[1152px]">
        <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
          Elke handeling staat in je logboek.
        </h2>
        <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>
          Met de tijd, wie akkoord gaf, het bewijs en hoe je het terugdraait. Ook het werk dat we niet doorrekenen staat erin, zoals de controle hieronder. Zo zie je wat we voor je doen.
        </p>

        <div className="mt-10 rounded-[14px] border border-border bg-white p-4 shadow-[0_1px_2px_rgba(10,22,40,0.04)] sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-1 pb-4">
            <p className="m-0 font-display text-[17px] font-bold text-primary">Logboek per dag, nieuwste bovenaan</p>
            <p className="m-0 text-[14px] text-muted">Uit de praktijk, geanonimiseerd</p>
          </div>
          <ul className="m-0 list-none space-y-3 p-0">
            {REGELS.map((r) => (
              <li key={r.tijd} className="rounded-[12px] border border-border bg-[#F7F8FA] p-4 sm:p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="font-display text-[16px] font-bold text-primary">{r.tijd}</span>
                  <span className="text-[15px] font-medium text-[#2A3A54]">{r.kanaal}</span>
                  <span className={`rounded-full px-2.5 py-0.5 font-display text-[12px] font-bold ${SOORT_STIJL[r.soort]}`}>{r.soort}</span>
                </div>
                <p className="m-0 mt-3 text-[16px] leading-[1.55] text-primary">{r.wat}</p>
                <div className="mt-4 grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
                  <Veld icoon={ShieldCheck} label="Akkoord">{r.go}</Veld>
                  <Veld icoon={FileCheck2} label="Bewijs">{r.bewijs}</Veld>
                  <Veld icoon={RotateCcw} label="Terugdraaien">{r.terug}</Veld>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
