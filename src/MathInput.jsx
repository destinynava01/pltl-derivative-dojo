import katex from 'katex'
import 'katex/dist/katex.min.css'
import { parse, toLatex } from './mathExpr'

// Where a derivative is typed, with a live preview of what the game reads ("6x^2 + cos(x)" shows as 6x² + cos(x)), so a
// missing parenthesis is caught before the lead sends it. The server checks it with the same parser (mathExpr.js).
export default function MathInput({ value, onChange, className = '' }) {
  let preview = null
  let problem = ''
  if (value.trim()) {
    try {
      preview = katex.renderToString(toLatex(parse(value)), { throwOnError: false, output: 'html', strict: 'ignore', displayMode: true })
    } catch (e) {
      problem = e.message
    }
  }
  return (
    <div className={className}>
      <input className="w-full min-w-0 rounded-lg border border-line bg-panel px-3 py-2 font-mono text-lg font-bold text-ink outline-none focus:border-accent"
        value={value} onChange={(e) => onChange(e.target.value)} placeholder="6x^2 + cos(x)" inputMode="text" autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Your derivative" />
      <div className="mt-2 min-h-12 rounded-lg border border-dashed border-line bg-card px-3 py-1 text-center">
        {preview && <div className="overflow-x-auto text-ink" dangerouslySetInnerHTML={{ __html: preview }} />}
        {!value.trim() && <p className="py-2 text-xs text-muted">What you type shows here, written out.</p>}
        {problem && <p className="py-2 text-sm font-bold text-warn">{problem}</p>}
      </div>
      <p className="mt-1 text-xs text-muted">Type like <code>3x^2</code>, <code>e^(2x)</code>, <code>sqrt(x)</code>, <code>ln(x)</code>, <code>sec(x)^2</code>, <code>arctan(x)</code>. Use parentheses for exponents and fractions: <code>e^(2x)</code>, <code>1/(x+1)</code>.</p>
    </div>
  )
}
