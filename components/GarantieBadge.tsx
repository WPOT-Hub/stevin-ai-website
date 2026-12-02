// Het keurmerk voor de tevredenheidsgarantie (Koen, 2 dec 2026). Nabootsing van zijn
// voorbeeld: twee grijze swooshes om twee regels hoofdletters en een groot, vet 100%.
// Wit vlak, tekst in het accentblauw van de huisstijl. Alle tekst blijft binnen de swooshes.
export default function GarantieBadge({ size = 120, donker = false, className = '' }: { size?: number; donker?: boolean; className?: string }) {
  const blauw = '#3D8EFF'
  const grijs = donker ? '#C5CBD3' : '#B4BAC2'
  const font = 'Inter, system-ui, sans-serif'
  return (
    <svg role="img" aria-label="100% tevredenheidsgarantie" width={size} height={size * 0.87} viewBox="0 0 300 260" className={className} style={{ flexShrink: 0 }}>
      <g transform="rotate(-12 150 130)">
        <path d="M10 134 A140 112 0 0 0 290 118 A136 94 0 0 1 10 134 Z" fill={grijs} />
        <path d="M22 108 A134 108 0 0 1 286 112 A130 100 0 0 0 22 108 Z" fill={grijs} opacity="0.75" />
      </g>
      <text x="150" y="88" textAnchor="middle" fontFamily={font} fontWeight="500" fontSize="23" letterSpacing="0.3" fill={blauw}>
        TEVREDENHEIDS-
      </text>
      <text x="150" y="116" textAnchor="middle" fontFamily={font} fontWeight="500" fontSize="23" letterSpacing="0.3" fill={blauw}>
        GARANTIE
      </text>
      <text x="150" y="186" textAnchor="middle" fontFamily={font} fontWeight="800" fontSize="68" letterSpacing="-2" fill={blauw}>
        100%
      </text>
    </svg>
  )
}
