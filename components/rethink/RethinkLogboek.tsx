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

function Lijst() {
  return (
    <div>
      {DAGEN.map((d) => (
        <div key={d.dag} className="lgb-dag">
          <p className="lgb-datum">{d.dag}</p>
          <ul className="lgb-lijst">
            {d.regels.map((r) => (
              <li key={d.dag + r.tijd + r.wat} className="lgb-rij">
                <div>
                  <p className="lgb-kop">
                    <b>{r.tijd}</b>
                    <span>{r.kanaal}</span>
                  </p>
                  <p className="lgb-wat">{r.wat}</p>
                </div>
                <dl className="lgb-velden">
                  <div><dt>Akkoord</dt><dd>{r.go}</dd></div>
                  <div><dt>Bewijs</dt><dd>{r.bewijs}</dd></div>
                  <div><dt>Terugdraaien</dt><dd>{r.terug}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

// De stijl staat in een keer hier, niet als klassen op elke regel: de gebouwde
// homepage mag niet boven de snelheidsgrens uit (scripts/check-snelheid.ts).
const STIJL = `
  .lgb-venster { height: 520px; overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%); }
  @media (min-width: 640px) { .lgb-venster { height: 480px; } }
  @keyframes lgb-schuif { from { transform: translateY(0); } to { transform: translateY(calc(-100% + 480px)); } }
  .lgb-spoor { animation: lgb-schuif 60s ease-in-out infinite alternate; will-change: transform; }
  .lgb-venster:hover .lgb-spoor, .lgb-venster:focus-within .lgb-spoor { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) { .lgb-venster { overflow-y: auto; } .lgb-spoor { animation: none; } }
  [data-beweging="uit"] .lgb-venster { overflow-y: auto; }
  [data-beweging="uit"] .lgb-spoor { animation: none; }
  .lgb-datum { margin: 0; padding: 4px 4px 8px; font: 700 13px var(--font-display, inherit); color: #5A6B82; }
  .lgb-dag { padding-bottom: 12px; }
  .lgb-lijst { margin: 0; padding: 0; list-style: none; display: grid; gap: 10px; }
  .lgb-rij { display: grid; gap: 12px 24px; padding: 16px; border: 1px solid #D6DDE8; border-radius: 12px; background: #F7F8FA; }
  .lgb-kop { margin: 0; display: flex; align-items: center; gap: 12px; }
  .lgb-kop b { font-size: 15px; color: #0A1628; }
  .lgb-kop span { padding: 2px 10px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px #D6DDE8; font-size: 12px; font-weight: 700; color: #2A3A54; }
  .lgb-wat { margin: 8px 0 0; font-size: 16px; line-height: 1.5; color: #0A1628; }
  .lgb-velden { margin: 0; display: grid; gap: 12px; padding-top: 12px; border-top: 1px solid #D6DDE8; }
  .lgb-velden dt { font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #5A6B82; }
  .lgb-velden dd { margin: 4px 0 0; font-size: 14px; line-height: 1.4; color: #2A3A54; }
  @media (min-width: 640px) { .lgb-velden { grid-template-columns: repeat(3, 1fr); } }
  @media (min-width: 1024px) { .lgb-rij { grid-template-columns: 1.35fr 1fr; align-items: center; } .lgb-velden { padding: 0 0 0 24px; border-top: 0; border-left: 1px solid #D6DDE8; } }
`

export function LogboekBlok({ kop, intro }: { kop: string; intro: string }) {
  return (
    <div className="mx-auto w-full max-w-[1360px]">
      <style>{STIJL}</style>
      <h2 className="m-0 max-w-[22ch] font-display font-extrabold text-primary" style={h2Stijl}>
        {kop}
      </h2>
      <p className={`m-0 mt-5 max-w-[680px] ${tekst}`}>{intro}</p>

      <div className="mt-10 rounded-[14px] border border-border bg-white p-3 shadow-[0_1px_2px_rgba(10,22,40,0.04)] sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1 pb-4">
          <p className="m-0 font-display text-[17px] font-bold text-primary">Logboek van een klant</p>
          <p className="m-0 text-[14px] text-muted">Echte regels uit november, zonder namen en bedragen</p>
        </div>
        <div className="lgb-venster" tabIndex={0} aria-label="Logboek van een klant, scrolt vanzelf">
          <div className="lgb-spoor">
            <Lijst />
          </div>
        </div>
      </div>
    </div>
  )
}
