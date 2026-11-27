import { BELT_COLORS } from './config'

// A team's corner of the dojo: their fighter (headband in the team color, wearing the highest belt earned so far), the
// belt rack (one belt per round, lit once that round is cleared), and the boards: one breaks for every right answer.
// Pure SVG and CSS.
export default function Dojo({ rounds = [], broken = 0, total = 0, color = '#e03131', compact = false, label = true, className = '' }) {
  const earned = rounds.filter((r) => r.done === r.steps)
  const belt = earned.length ? BELT_COLORS[earned[earned.length - 1].belt] : '#e7e5e4'
  const left = Math.max(0, total - broken)
  const stack = Math.min(left, 10)
  const pile = Math.min(broken, 14)
  return (
    <div className={`relative ${className}`}>
      <svg viewBox={compact ? '0 24 300 196' : '0 0 300 220'} className="block h-auto w-full" role="img" aria-label={`${broken} boards broken, ${earned.length} belts earned`}>
        {/* Shoji wall and wooden floor */}
        <rect width="300" height="220" fill="#2b1d17" />
        <rect x="10" y="10" width="280" height="130" fill="#f3e9d2" opacity="0.92" />
        {[80, 150, 220].map((x) => <line key={x} x1={x} y1="10" x2={x} y2="140" stroke="#5a3d2b" strokeWidth="4" />)}
        {[52, 96].map((y) => <line key={y} x1="10" y1={y} x2="290" y2={y} stroke="#5a3d2b" strokeWidth="2" />)}
        <rect x="10" y="10" width="280" height="130" fill="none" stroke="#5a3d2b" strokeWidth="6" />
        <circle cx="236" cy="54" r="18" fill="#e03131" opacity="0.85" />
        <rect y="140" width="300" height="80" fill="#8b5a33" />
        {[160, 182, 204].map((y) => <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="#6f4425" strokeWidth="1.5" />)}
        {/* The belt rack */}
        <rect x="20" y="18" width="104" height="4" fill="#5a3d2b" />
        {rounds.map((r, i) => (
          <g key={r.id}>
            <rect x={24 + i * 12} y="22" width="8" height="26" rx="1.5" fill={r.done === r.steps ? BELT_COLORS[r.belt] : '#000'} opacity={r.done === r.steps ? 1 : 0.18} stroke="#00000033" />
          </g>
        ))}
        {/* The fighter */}
        <g className="ready" transform="translate(96 108)">
          <circle cx="0" cy="0" r="13" fill="#f2c9a0" />
          <rect x="-13" y="-7" width="26" height="5" fill={color} />
          <path d="M 13 -5 l 10 -4 M 13 -3 l 9 3" stroke={color} strokeWidth="3" />
          <path d="M -16 14 L 16 14 L 20 58 L -20 58 Z" fill="#fafaf9" stroke="#d6d3d1" strokeWidth="1.5" />
          <path d="M 0 14 L -8 34 M 0 14 L 8 34" stroke="#d6d3d1" strokeWidth="1.5" />
          <rect x="-19" y="40" width="38" height="6" fill={belt} stroke="#00000033" />
          <path d="M 4 46 l -4 14 M 8 46 l 2 14" stroke={belt} strokeWidth="4" strokeLinecap="round" />
          <path d="M 16 20 L 44 30 L 52 26" stroke="#fafaf9" strokeWidth="9" strokeLinecap="round" fill="none" />
          <circle cx="54" cy="25" r="5" fill="#f2c9a0" />
          <path d="M -16 20 L -30 40" stroke="#fafaf9" strokeWidth="9" strokeLinecap="round" />
          <path d="M -12 58 L -16 92 M 12 58 L 22 92" stroke="#fafaf9" strokeWidth="11" strokeLinecap="round" />
        </g>
        {/* Boards still to break, on two blocks */}
        <rect x="178" y="176" width="14" height="24" fill="#57534e" /><rect x="250" y="176" width="14" height="24" fill="#57534e" />
        {Array.from({ length: stack }, (_, i) => (
          <rect key={i} x="172" y={168 - i * 7} width="98" height="6" rx="1" fill="#d6a46b" stroke="#8b5a33" />
        ))}
        {/* The broken pile */}
        {Array.from({ length: pile }, (_, i) => (
          <g key={i} transform={`translate(${16 + (i % 4) * 16} ${200 - Math.floor(i / 4) * 7}) rotate(${(i % 3) * 9 - 9})`}>
            <rect x="0" y="0" width="22" height="5" fill="#d6a46b" stroke="#8b5a33" />
            <path d="M 22 0 l 3 2 l -3 3" fill="#d6a46b" stroke="#8b5a33" />
          </g>
        ))}
      </svg>
      {label && (
        <div className="pointer-events-none absolute left-2 top-2 flex flex-wrap gap-1 text-xs font-bold">
          <span className="rounded-md bg-black/60 px-2 py-0.5 text-white">🪵 {broken} broken{left ? ` · ${left} to go` : ''}</span>
        </div>
      )}
    </div>
  )
}
