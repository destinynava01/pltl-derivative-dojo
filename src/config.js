// Change these to rebrand the game.
export const SITE_NAME = 'Derivative Dojo'
export const SITE_TAGLINE = 'Master each rule, earn each belt, break every board.'
export const HUB_URL = 'https://pltl-game-hub.vercel.app'

export const MIN_TEAMS = 1
export const MAX_TEAMS = 8
// Team colors (the same order the server uses)
export const TEAM_COLORS = ['#22d3ee', '#f472b6', '#a3e635', '#fbbf24', '#a78bfa', '#fb923c', '#34d399', '#60a5fa']
export const DURATIONS = [null, 20, 30, 45] // minutes (null: no clock)

export const BELT_COLORS = { white: '#f8fafc', yellow: '#facc15', orange: '#fb923c', green: '#22c55e', blue: '#3b82f6', purple: '#a855f7', brown: '#92400e', black: '#111827' }

// The rounds (belts), in play order (the same ids the server uses)
export const ROUNDS = [
  { id: 'power', title: 'White belt: the power rule', belt: 'white', emoji: '⚪', what: 'Polynomials, negative and fractional powers, a tangent slope', steps: 3 },
  { id: 'explog', title: 'Yellow belt: exponentials and logs', belt: 'yellow', emoji: '🟡', what: 'eˣ, aˣ, ln x and log_b x', steps: 3 },
  { id: 'product', title: 'Orange belt: the product rule', belt: 'orange', emoji: '🟠', what: "f′g + fg′", steps: 3 },
  { id: 'quotient', title: 'Green belt: the quotient rule', belt: 'green', emoji: '🟢', what: '(f′g − fg′) / g²', steps: 3 },
  { id: 'chain', title: 'Blue belt: the chain rule', belt: 'blue', emoji: '🔵', what: "Outside′(inside) × inside′", steps: 3 },
  { id: 'trig', title: 'Purple belt: trig and inverse trig', belt: 'purple', emoji: '🟣', what: 'sin, cos, tan, sec, csc, arctan, arcsin', steps: 3 },
  { id: 'implicit', title: 'Brown belt: implicit differentiation', belt: 'brown', emoji: '🟤', what: 'dy/dx at a point on a curve', steps: 3, optional: true },
  { id: 'black', title: 'Black belt: everything at once', belt: 'black', emoji: '⚫', what: 'Rules combined, and logarithmic differentiation (xˣ)', steps: 3, optional: true },
]
export const roundOf = (id) => ROUNDS.find((r) => r.id === id)

// mm:ss left on the clock
export function clockText(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// Answers as one line of text (the peek's list of tries). cur is the step the phones see.
export function describeAnswer(cur, a = {}) {
  if (!cur) return ''
  if (cur.kind === 'expr') return String(a.expr ?? '')
  if (cur.kind === 'number') return String(a.number ?? '')
  return (cur.fields ?? []).map((f) => `${cur.fields.length > 1 ? `${f.label}: ` : ''}${f.choices.find((c) => c.id === a.picks?.[f.key])?.text ?? '?'}`).join(' · ')
}

// Boards broken: one per step answered right (not the ones whose answer was shown)
export const brokenOf = (c) => (c?.solved ?? []).filter((s) => !s.revealed).length

// Leader scenarios (the /scenarios and /review pages): this game's id, and the pages' background
export const SCENARIO_GAME = 'dojo'
export const PAGE_BG = 'lab-bg'
