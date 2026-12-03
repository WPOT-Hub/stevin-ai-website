import { RotateCcw, ShieldCheck, FileCheck2 } from 'lucide-react'
import { h2Stijl, tekst } from './RethinkBlokken'

// Logboekanimatie op de homepage (W-964, 3 dec 2026, Koen: "een lichte animatie
// voor op de website, zoals de video maar zonder geluid"). Gebaseerd op de
// regels uit de logboekvideo van november: een klantlogboek, geanonimiseerd.
// Geen echte namen, bedragen, ordernummers, account- of advertentie-ID's en
// geen namen van interne tools of AI-modellen. De lijst schuift vanzelf door
// (CSS, geen video); bij prefers-reduced-motion staat hij stil en scrolt hij
// met de hand.

type Regel = { tijd: string; kanaal: string; wat: string; go: string; bewijs: string; terug: string }
type Dag = { dag: string; regels: Regel[] }

const DAGEN: Dag[] = [
  {
    dag: '30 nov 2026',
    regels: [
      { tijd: '21:55', kanaal: 'Google Ads', wat: 'Einde Cyber Monday voorbereid. De actieteksten gaan om middernacht terug naar de standaardversie.', go: 'Consultant 21:55', bewijs: 'Teruggelezen in Google Ads', terug: 'Niet nodig' },
      { tijd: '21:45', kanaal: 'Overig', wat: 'Budgetgrens van twee weken gelezen: hoeveel vertoningen we missen door budget en hoeveel door de advertentierang.', go: 'Consultant 21:45', bewijs: 'Notitie', terug: 'Niet nodig' },
      { tijd: '21:40', kanaal: 'Overig', wat: 'Stand Cyber Monday gelezen: betaalde bestellingen, omzet en welk deel via Google Ads kwam.', go: 'Consultant 21:40', bewijs: 'Notitie', terug: 'Niet nodig' },
      { tijd: '21:38', kanaal: 'Mail', wat: 'Mail met de link naar het werkbord verstuurd aan de klant.', go: 'Consultant 21:38', bewijs: 'Verzonden bericht', terug: 'Niet nodig' },
    ],
  },
  {
    dag: '21 nov 2026',
    regels: [
      { tijd: '20:04', kanaal: 'Mail', wat: 'Nieuw concept aan de websitebouwer, alleen met wat vandaag is nagekeken.', go: 'Consultant 20:04', bewijs: 'Verzonden bericht', terug: 'Niet nodig' },
      { tijd: '20:02', kanaal: 'Mail', wat: 'Beweringen in het concept nagekeken bij de bron.', go: 'Alleen lezen', bewijs: 'Mail', terug: 'Niet nodig' },
      { tijd: '19:57', kanaal: 'Mail', wat: 'Concept vervangen door een kort verzoek om volledige beheerrechten op de site.', go: 'Consultant 19:57', bewijs: 'Verzonden bericht', terug: 'Niet nodig' },
      { tijd: '19:55', kanaal: 'Overig', wat: 'Herinnering aan de websitebouwer over een ontbrekende instelling in de advertentietag.', go: 'Consultant 19:55', bewijs: 'Notitie', terug: 'Niet nodig' },
    ],
  },
  {
    dag: '18 nov 2026',
    regels: [
      { tijd: '23:40', kanaal: 'Overig', wat: 'Open punt bijgewerkt na een afgeronde wijziging.', go: 'Consultant 23:40', bewijs: 'Notitie', terug: 'Niet nodig' },
      { tijd: '23:35', kanaal: 'Besluit', wat: 'Open punt over Microsoft Ads bijgewerkt na het besluit van vanavond.', go: 'Consultant 23:35', bewijs: 'Chat met de klant', terug: 'Niet nodig' },
      { tijd: '22:08', kanaal: 'Toegang', wat: 'Afspraak aangescherpt: de klant krijgt nog geen toegang tot het dashboard.', go: 'Consultant 22:08', bewijs: 'Toegangslijst', terug: 'Niet nodig' },
      { tijd: '21:55', kanaal: 'Overig', wat: 'Nieuwe kennis over de klant vastgelegd in het klantdossier.', go: 'Consultant 21:55', bewijs: 'Notitie', terug: 'Niet nodig' },
    ],
  },
  {
    dag: '7 nov 2026',
    regels: [{ tijd: '10:31', kanaal: 'Appje', wat: 'WhatsApp-bericht van de klant.', go: 'Alleen lezen', bewijs: 'Chat', terug: 'Niet nodig' }],
  },
  {
    dag: '6 nov 2026',
    regels: [
      { tijd: '19:10', kanaal: 'Tag Manager', wat: 'Correctiemail aan de websitebouwer: pagina’s laden via een oud meetadres.', go: 'Consultant 19:10', bewijs: 'Versie in Tag Manager', terug: 'Niet nodig' },
      { tijd: '14:44', kanaal: 'Google Ads', wat: 'Avondcampagne weer aan, met een lager budget.', go: 'Klant 14:44', bewijs: 'Teruggelezen in Google Ads', terug: 'Vorige instelling uit back-up' },
      { tijd: '14:35', kanaal: 'Factuur', wat: 'Klant accepteert de gesplitste bedragen van een factuur.', go: 'Alleen lezen', bewijs: 'Factuur en boeking', terug: 'Niet nodig' },
    ],
  },
]

function Veld({ icoon: Icoon, label, children }: { icoon: typeof RotateCcw; label: string; children: string }) {
  return (
    <div className="min-w-0">
      <p className="m-0 flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
        <Icoon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
        {label}
      </p>
      <p className="m-0 mt-1 text-[14px] leading-[1.4] text-[#2A3A54]">{children}</p>
    </div>
  )
}

function Lijst() {
  return (
    <div>
      {DAGEN.map((d) => (
        <div key={d.dag} className="pb-3">
          <p className="m-0 px-1 pb-2 pt-1 font-display text-[13px] font-bold text-muted">{d.dag}</p>
          <ul className="m-0 list-none space-y-2.5 p-0">
            {d.regels.map((r) => (
              <li key={d.dag + r.tijd + r.wat} className="grid gap-x-6 gap-y-3 rounded-[12px] border border-border bg-[#F7F8FA] p-4 lg:grid-cols-[1.35fr_1fr] lg:items-center">
                <div className="min-w-0">
                  <div className="flex items-center gap-x-3">
                    <span className="font-display text-[15px] font-bold text-primary">{r.tijd}</span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-display text-[12px] font-bold text-[#2A3A54] ring-1 ring-border">{r.kanaal}</span>
                  </div>
                  <p className="m-0 mt-2 text-[16px] leading-[1.5] text-primary">{r.wat}</p>
                </div>
                <div className="grid gap-3 border-t border-border pt-3 sm:grid-cols-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <Veld icoon={ShieldCheck} label="Akkoord">{r.go}</Veld>
                  <Veld icoon={FileCheck2} label="Bewijs">{r.bewijs}</Veld>
                  <Veld icoon={RotateCcw} label="Terugdraaien">{r.terug}</Veld>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function LogboekBlok({ kop, intro }: { kop: string; intro: string }) {
  return (
    <div className="mx-auto w-full max-w-[1360px]">
      <style>{`
        @keyframes logboek-schuif { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        .logboek-venster { -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%); }
        .logboek-spoor { animation: logboek-schuif 70s linear infinite; will-change: transform; }
        .logboek-venster:hover .logboek-spoor, .logboek-venster:focus-within .logboek-spoor { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .logboek-venster { overflow-y: auto; }
          .logboek-spoor { animation: none; }
          .logboek-kopie { display: none; }
        }
      `}</style>
      <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
        {kop}
      </h2>
      <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>{intro}</p>

      <div className="mt-10 rounded-[14px] border border-border bg-white p-3 shadow-[0_1px_2px_rgba(10,22,40,0.04)] sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1 pb-4">
          <p className="m-0 font-display text-[17px] font-bold text-primary">Logboek van een klant</p>
          <p className="m-0 text-[14px] text-muted">Echte regels uit november, zonder namen en bedragen</p>
        </div>
        <div className="logboek-venster h-[520px] overflow-hidden sm:h-[480px]" tabIndex={0} aria-label="Logboek van een klant, scrolt vanzelf">
          <div className="logboek-spoor">
            <Lijst />
            <div className="logboek-kopie" aria-hidden="true">
              <Lijst />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
