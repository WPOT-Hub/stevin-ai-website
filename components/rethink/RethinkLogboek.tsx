import { h2Stijl, tekst } from './RethinkBlokken'
import { LogboekSchuif } from './LogboekSchuif'

// Logboekanimatie op de homepage (W-964, 3 dec 2026, Koen: "een lichte animatie
// voor op de website, zoals de video maar zonder geluid"). Gebaseerd op de
// regels uit de logboekvideo van november: een klantlogboek, geanonimiseerd.
// Geen echte namen, bedragen, ordernummers, account- of advertentie-ID's en
// geen namen van interne tools of AI-modellen. De lijst schiet snel door en
// stopt op de regels met stop: true (LogboekSchuif); bij prefers-reduced-motion
// of Beweging uit staat hij stil en scrolt hij met de hand.

// De stijl staat in een keer hier, niet als klassen op elke regel: de gebouwde
// homepage mag niet boven de snelheidsgrens uit (scripts/check-snelheid.ts).
const STIJL = `
  .lgb-venster { height: 520px; overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%); mask-image: linear-gradient(to bottom, transparent 0, #000 36px, #000 calc(100% - 36px), transparent 100%); }
  @media (min-width: 640px) { .lgb-venster { height: 480px; } }
  .lgb-spoor { position: relative; will-change: transform; }
  @media (prefers-reduced-motion: reduce) { .lgb-venster { overflow-y: auto; } .lgb-spoor { transform: none !important; } }
  [data-beweging="uit"] .lgb-venster { overflow-y: auto; }
  [data-beweging="uit"] .lgb-spoor { transform: none !important; }
  .lgb-rij { transition: border-color .25s ease, background-color .25s ease, box-shadow .25s ease; }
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
  .lgb-rij[data-actief] { border-color: #3C8EFF; background: #fff; box-shadow: 0 0 0 3px rgba(60,142,255,.15); }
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
        <LogboekSchuif />
      </div>
    </div>
  )
}
