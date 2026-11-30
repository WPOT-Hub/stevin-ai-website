/**
 * Spiegels van de koude verzenddomeinen dichtzetten (W-938, 1 dec 2026).
 *
 * De negen verzenddomeinen uit content/campaign-landings/domains.ts hangen aan
 * dit Vercel-project. Op `/` toont elk domein zijn eigen campagnepagina (besluit
 * Koen 20 aug 2026, Route B). Maar de middleware regelde alleen `/`, dus elk
 * ander pad gaf de gewone site terug met status 200. Google toonde op 1 dec 2026
 * pagina's van joinstevin.com en marketingineigenbeheer.com als eigen
 * zoekresultaat, en een AI-antwoord kan die kopie als bron nemen in plaats van
 * stevin.ai. Koen 28 nov: laten staan tot er bewijs is dat een spiegel in de
 * index staat; 1 dec: "Ja doe de 301".
 *
 * Wat op het verzenddomein blijft, omdat de koude mails ernaar linken en een
 * linkdomein dat afwijkt van het verzenddomein een spamsignaal is
 * (scripts/send_cold_batch.py in de Hub):
 * - `/` en `/_campaign/...`: de campagnepagina, al geregeld in de middleware;
 * - `/audit`: de link in de tekst van de mail;
 * - `/kies`, `/c/handtekening` en het logo: vallen al buiten de matcher van de
 *   middleware, dus komen hier nooit langs.
 * Al het andere gaat met een 301 naar hetzelfde pad op stevin.ai.
 */
const BLIJFT_OP_VERZENDDOMEIN = /^\/(?:nl\/)?audit\/?$/

export const HOOFDDOMEIN = 'https://stevin.ai'

/** Het doel van de 301, of null als het pad op het verzenddomein blijft. */
export function spiegelDoel(pad: string, zoek: string): string | null {
  if (pad === '/' || pad.startsWith('/_campaign/')) return null
  if (BLIJFT_OP_VERZENDDOMEIN.test(pad)) return null
  return `${HOOFDDOMEIN}${pad}${zoek}`
}
