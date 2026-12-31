/**
 * VERGRENDELD: de chat weet wat er op de site staat (W-1082, 27 dec 2026).
 *
 * Koen vroeg of de chat nog klopte met de site. Dat deed hij niet: agents
 * buiten marketing en sales, gevonden worden in ChatGPT en bestaande klanten
 * stonden wel op de pagina, maar de chat wist er niets van. Koen: "Kan dat
 * voortaan mee in je checks".
 *
 * In prebuild vergelijkt dit script de tekst van de pagina's hieronder met de
 * tekst waarbij de chat voor het laatst is nagelopen (data/chat-nagelopen.json).
 * Is een zin veranderd en de chat niet nagelopen, dan faalt de build. Opmaak en
 * commentaar tellen niet mee, alleen tekst die een bezoeker leest.
 *
 * Tekst gewijzigd? Dan in deze volgorde:
 * 1. Klopt het antwoord van de chat nog? Zo niet, pas dan eerst
 *    src/core/vraagbot/kennis.ts in Stevin-Hub aan en rol de Hub uit.
 * 2. Staat er iets nieuws op de pagina, zet er dan hieronder een vraag bij.
 * 3. npm run chat:nalopen. Dat stelt alle vragen aan de echte chat en legt de
 *    antwoorden vast. Lees ze terug naast de pagina: het script ziet of de chat
 *    iets niet weet, niet of een antwoord goed klinkt.
 *
 * De chat neemt 50 vragen per dag aan vanaf een IP-adres.
 */

import { execFile } from 'child_process'
import { createHash } from 'crypto'
import fs from 'fs'
import ts from 'typescript'
import { promisify } from 'util'

const VASTGELEGD = 'data/chat-nagelopen.json'
const CHAT = 'https://hub.stevin.ai/api/vraagbot/vraag'

const PAGINAS = [
  'RethinkHome',
  'RethinkPlatform',
  'RethinkTarieven',
  'RethinkGeo',
  'RethinkLeadopvolging',
  'RethinkGoogleAds',
  'BreinFunnel',
  'RethinkSocial',
  'RethinkMarketingIntelligence',
  'RethinkContact',
  // Gedeelde blokken, zoals de garantie met de opzegtermijn.
  'RethinkBlokken',
].map((n) => `components/rethink/${n}.tsx`)

/**
 * De chat formuleert elke keer anders, dus `bevat` toetst alleen de kern: ja of nee, en de bedragen.
 * Zet er vragen in die een bezoeker na het lezen van de site kan stellen. Van elke groep moet er een in het
 * antwoord staan, als heel woord of als begin van een woord van vier letters of meer.
 */
const VRAGEN: { vraag: string; bevat: string[][] }[] = [
  { vraag: 'Wat kost het?', bevat: [['1.499'], ['2.499'], ['399']] },
  { vraag: 'Wat krijg ik voor 2499 per maand?', bevat: [['opvolg'], ['offerte', 'agent']] },
  { vraag: 'Wat doen jullie precies?', bevat: [['klanten'], ['agents']] },
  { vraag: 'Bouwen jullie ook agents buiten marketing en sales, bijvoorbeeld voor mijn administratie?', bevat: [['ja', 'dat doen we'], ['agent']] },
  { vraag: 'Doen jullie ook iets met bestaande klanten, zoals reviews en herhaalaankopen?', bevat: [['ja'], ['review']] },
  { vraag: 'Zorgen jullie dat ik gevonden word in ChatGPT?', bevat: [['ja'], ['meten']] },
  { vraag: 'Kan een agent mijn telefoon opnemen als ik er niet ben?', bevat: [['ja', 'dat kan', 'kan een agent']] },
  // Een onvoorwaardelijk ja is hier fout: koppelen lukt niet bij elk telefoontje.
  { vraag: 'Kunnen jullie altijd zien welke campagne een telefoontje opleverde?', bevat: [['nee', 'niet altijd', 'niet elk', 'niet bij elk', 'niet zeker', 'soms', 'vaak', 'meestal'], ['campagne', 'advertentie']] },
  { vraag: 'Wat is het verschil tussen adverteren op Google en op Instagram?', bevat: [['zoek'], ['instagram']] },
  { vraag: 'Wat is de eerste stap?', bevat: [['kennismaking'], ['half uur']] },
  { vraag: 'Wat is de opzegtermijn?', bevat: [['drie maanden'], ['maand opzegtermijn', 'elke maand', 'per maand']] },
]
const WEET_NIET = /\b(weet ik niet|weten we niet|niet zeker|zoeken we graag voor je uit)\b/i

/**
 * Alle tekst die een bezoeker kan lezen, in volgorde. Een losse string telt mee vanaf drie woorden (korter is
 * meestal een sleutel of een kleur) of als er een bedrag in staat, zoals 'vanaf €1.499'.
 */
function tekstVan(pad: string): string {
  const bron = ts.createSourceFile(pad, fs.readFileSync(pad, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const uit: string[] = []
  const loop = (n: ts.Node) => {
    if (ts.isImportDeclaration(n)) return
    if (ts.isJsxAttribute(n) && ['className', 'style'].includes(n.name.getText(bron))) return
    if (ts.isJsxText(n) || ts.isStringLiteralLike(n) || ts.isTemplateHead(n) || ts.isTemplateMiddleOrTemplateTail(n)) {
      const t = n.text.replace(/\s+/g, ' ').trim()
      if (t && (ts.isJsxText(n) || t.split(' ').length >= 3 || t.includes('€'))) uit.push(t)
    }
    ts.forEachChild(n, loop)
  }
  loop(bron)
  return uit.join('\n')
}
const vingerafdruk = (pad: string) => createHash('sha256').update(tekstVan(pad)).digest('hex').slice(0, 16)

/** 'ja' telt alleen als woord en niet als begin van 'jaar'; 'opvolg' mag wel het begin van 'opvolging' zijn. */
function staatErin(woord: string, antwoord: string): boolean {
  const w = woord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?<![\\w.])${w}${woord.length < 4 ? '(?![\\w])' : ''}`, 'i').test(antwoord)
}

async function vraagAanChat(vraag: string): Promise<string> {
  const { stdout: uit } = await promisify(execFile)(
    'curl',
    ['-sS', '-m', '60', CHAT, '-H', 'Origin: https://stevin.ai', '-H', 'Content-Type: application/json', '--data-binary', JSON.stringify({ vraag, taal: 'nl', pagina: '/' })],
    { encoding: 'utf8' },
  )
  const antwoord = JSON.parse(uit).antwoord
  if (typeof antwoord !== 'string' || !antwoord) throw new Error(`geen antwoord van de chat: ${uit.slice(0, 200)}`)
  return antwoord
}

async function nalopen() {
  const antwoorden: Record<string, string> = {}
  let fout = 0
  const gekregen = await Promise.all(VRAGEN.map((v) => vraagAanChat(v.vraag)))
  for (const [i, { vraag, bevat }] of VRAGEN.entries()) {
    const antwoord = gekregen[i]
    const mist = bevat.filter((groep) => !groep.some((w) => staatErin(w, antwoord)))
    const klachten = [...(WEET_NIET.test(antwoord) ? ['de chat weet het niet'] : []), ...mist.map((g) => `mist "${g.join('" of "')}"`)]
    antwoorden[vraag] = antwoord
    console.log(`\n${klachten.length ? '✗' : '✓'} ${vraag}\n  ${antwoord}${klachten.length ? `\n  FOUT: ${klachten.join(', ')}` : ''}`)
    if (klachten.length) fout++
  }
  if (fout) {
    console.error(`\n✗ ${fout} van ${VRAGEN.length} antwoorden kloppen niet met de site. Er is niets vastgelegd.\n`)
    process.exit(1)
  }
  const inhoud = {
    nagelopen: new Date().toISOString(),
    paginas: Object.fromEntries(PAGINAS.map((p) => [p, vingerafdruk(p)])),
    antwoorden,
  }
  fs.writeFileSync(VASTGELEGD, JSON.stringify(inhoud, null, 2) + '\n')
  console.log(`\n✓ Vastgelegd in ${VASTGELEGD}. Lees de antwoorden hierboven terug naast de pagina.`)
}

function controleer() {
  if (!fs.existsSync(VASTGELEGD)) {
    console.error(`\n✗ ${VASTGELEGD} ontbreekt. Draai npm run chat:nalopen.\n`)
    process.exit(1)
  }
  const { paginas, nagelopen } = JSON.parse(fs.readFileSync(VASTGELEGD, 'utf8'))
  const anders = PAGINAS.filter((p) => paginas[p] !== vingerafdruk(p))
  if (anders.length) {
    console.error('\n✗ De tekst op de site is veranderd en de chat is daarna niet nagelopen.\n')
    for (const p of anders) console.error(`  - ${p}`)
    console.error('\nDraai npm run chat:nalopen en lees bovenin scripts/check-chat.ts wat je doet als de chat achterloopt.\n')
    process.exit(1)
  }
  console.log(`✓ Chat nagelopen bij de tekst die nu op de site staat (${nagelopen.slice(0, 10)}).`)
}

if (process.argv.includes('--nalopen')) {
  nalopen().catch((e) => {
    console.error(`\n✗ De chat gaf geen antwoord. Er is niets vastgelegd.\n${e}`)
    process.exit(1)
  })
} else controleer()
