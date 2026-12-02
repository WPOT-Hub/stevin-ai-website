// Het keurmerk voor de tevredenheidsgarantie (Koen, 2 dec 2026). Vlakke cirkel in
// navy of wit, met de accentkleur van de huisstijl. Alle tekst blijft binnen de
// binnenring: 100% op 48 breed, de twee regels op 12.
export default function GarantieBadge({ size = 120, donker = false, className = '' }: { size?: number; donker?: boolean; className?: string }) {
  const vlak = donker ? '#FFFFFF' : '#0A1628'
  const tekst = donker ? '#0A1628' : '#FFFFFF'
  const accent = '#3D8EFF'
  const font = 'Inter, system-ui, sans-serif'
  return (
    <svg role="img" aria-label="100% tevredenheidsgarantie" width={size} height={size} viewBox="0 0 200 200" className={className} style={{ flexShrink: 0 }}>
      <circle cx="100" cy="100" r="98" fill={vlak} />
      <circle cx="100" cy="100" r="88" fill="none" stroke={accent} strokeWidth="3" />
      <text x="100" y="108" textAnchor="middle" fontFamily={font} fontWeight="800" fontSize="48" letterSpacing="-1.5" fill={tekst}>
        100%
      </text>
      <rect x="76" y="122" width="48" height="4" rx="2" fill={accent} />
      <text x="100" y="144" textAnchor="middle" fontFamily={font} fontWeight="700" fontSize="12" letterSpacing="0.8" fill={tekst}>
        TEVREDENHEIDS
      </text>
      <text x="100" y="161" textAnchor="middle" fontFamily={font} fontWeight="700" fontSize="12" letterSpacing="2" fill={tekst}>
        GARANTIE
      </text>
    </svg>
  )
}
