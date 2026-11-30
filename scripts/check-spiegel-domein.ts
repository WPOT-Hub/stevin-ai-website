// W-938: controleert welke paden op een koud verzenddomein blijven en welke
// met een 301 naar stevin.ai gaan. Draai met: npx tsx scripts/check-spiegel-domein.ts
import { spiegelDoel } from '../lib/spiegelDomein'

const gevallen: Array<[string, string, string | null]> = [
  ['/', '', null],
  ['/_campaign/joinstevin.com', '', null],
  ['/audit', '?utm_source=cold_email_body', null],
  ['/audit/', '', null],
  ['/nl/audit', '', null],
  ['/auditx', '', 'https://stevin.ai/auditx'],
  ['/blog/wat-kost-google-ads-uitbesteden', '', 'https://stevin.ai/blog/wat-kost-google-ads-uitbesteden'],
  ['/google-ads-uitbesteden', '?utm_source=x', 'https://stevin.ai/google-ads-uitbesteden?utm_source=x'],
  ['/nl', '', 'https://stevin.ai/nl'],
  ['/tarieven', '', 'https://stevin.ai/tarieven'],
]

let fout = 0
for (const [pad, zoek, verwacht] of gevallen) {
  const kreeg = spiegelDoel(pad, zoek)
  const goed = kreeg === verwacht
  if (!goed) fout++
  console.log(`${goed ? 'goed' : 'FOUT'}  ${pad}${zoek} -> ${kreeg ?? 'blijft'}`)
}
if (fout) {
  console.error(`${fout} van ${gevallen.length} fout`)
  process.exit(1)
}
console.log(`alle ${gevallen.length} goed`)
