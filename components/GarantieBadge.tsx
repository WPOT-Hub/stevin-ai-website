// Het keurmerk voor de tevredenheidsgarantie (Koen, 2 dec 2026). Navy en accent
// uit de huisstijl, geen lettertype nodig buiten wat de pagina al laadt.
export default function GarantieBadge({ size = 120, donker = false, className = '' }: { size?: number; donker?: boolean; className?: string }) {
  const ink = donker ? '#FFFFFF' : '#0A1628'
  const accent = '#3D8EFF'
  return (
    <svg
      role="img"
      aria-label="100% tevredenheidsgarantie"
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      style={{ flexShrink: 0 }}
    >
      <circle cx="100" cy="100" r="94" fill="none" stroke={ink} strokeWidth="6" />
      <circle cx="100" cy="100" r="82" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="3 6" strokeLinecap="round" />
      <text x="100" y="112" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontWeight="800" fontSize="58" letterSpacing="-2" fill={ink}>
        100%
      </text>
      <rect x="44" y="124" width="112" height="2.5" rx="1.25" fill={accent} />
      <text x="100" y="146" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="13.5" letterSpacing="0.6" fill={ink}>
        TEVREDENHEIDS
      </text>
      <text x="100" y="163" textAnchor="middle" fontFamily="Inter, system-ui, sans-serif" fontWeight="700" fontSize="13.5" letterSpacing="2.2" fill={ink}>
        GARANTIE
      </text>
    </svg>
  )
}
