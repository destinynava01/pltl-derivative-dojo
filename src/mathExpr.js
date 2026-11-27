// Math expressions the way students type them: "6x^2 + cos(x)", "e^(2x)", "3sin(x)", "sin^2(x)", "sqrt(x)", "ln x",
// "x(x+1)", "2/(x+1)^2", "sec(x)^2", "arctan(3x)", "π". Parses into a small tree that can be evaluated (to check an
// answer by trying it at several x values) and written as LaTeX (so phones can show what was typed). The same file is
// in supabase _shared/ (for checking) and in Derivative Dojo's src/ (for the preview).
//
// Rules: implicit multiplication (2x, 3sin(x), x(x+1), (x+1)(x-1)); ^ or ** for powers, right to left (2^3^2 = 2^9);
// -x^2 = -(x^2); a function without parentheses takes the next factor (sin x, ln 2x, sin x cos x = sin(x)·cos(x));
// sin^2(x) = (sin x)^2 and sin^-1(x) = arcsin(x); log is base 10 (ln is base e).

const FUNCS = ['arcsin', 'arccos', 'arctan', 'asin', 'acos', 'atan', 'sqrt', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'ln', 'log', 'exp', 'abs']
const NAMES = [...FUNCS, 'pi', 'e', 'x', 'y']
const ALIAS = { asin: 'arcsin', acos: 'arccos', atan: 'arctan' }

function tokenize(src) {
  const s = String(src ?? '').replace(/\*\*/g, '^').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/÷/g, '/')
  const out = []
  let i = 0
  while (i < s.length) {
    const c = s[i]
    if (/\s/.test(c)) { i++; continue }
    if (/[0-9.]/.test(c)) {
      const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)/)
      if (!m) throw new Error(`I can't read "${c}" there.`)
      out.push({ k: 'num', v: Number(m[1]) })
      i += m[1].length
      continue
    }
    if (/[a-zA-Z]/.test(c)) {
      // Split a run of letters into known names, longest first ("xsinx" = x sin x)
      let run = s.slice(i).match(/^[a-zA-Z]+/)[0]
      i += run.length
      run = run.toLowerCase()
      while (run) {
        const name = NAMES.filter((n) => run.startsWith(n)).sort((a, b) => b.length - a.length)[0]
        if (!name) throw new Error(`I don't know "${run}". Use x, e, pi, and functions like sin, cos, ln, sqrt.`)
        out.push(FUNCS.includes(name) ? { k: 'fn', v: ALIAS[name] ?? name } : name === 'e' || name === 'pi' ? { k: 'const', v: name } : { k: 'var', v: name })
        run = run.slice(name.length)
      }
      continue
    }
    if ('+-*/^(),'.includes(c)) { out.push({ k: c }); i++; continue }
    if (c === '[' || c === '{') { out.push({ k: '(' }); i++; continue }
    if (c === ']' || c === '}') { out.push({ k: ')' }); i++; continue }
    throw new Error(`I can't read "${c}".`)
  }
  return out
}

export function parse(src) {
  const toks = tokenize(src)
  if (!toks.length) throw new Error('Type an answer.')
  let p = 0
  const peek = () => toks[p]
  const take = (k) => { if (toks[p]?.k !== k) throw new Error(k === ')' ? 'A parenthesis is missing.' : `Expected "${k}".`); return toks[p++] }
  const startsFactor = (t) => t && (t.k === 'num' || t.k === 'var' || t.k === 'const' || t.k === 'fn' || t.k === '(')

  function expr() {
    let a = term()
    while (peek() && (peek().k === '+' || peek().k === '-')) {
      const op = toks[p++].k
      a = { t: 'bin', op, a, b: term() }
    }
    return a
  }
  function term() {
    let a = unary()
    for (;;) {
      const t = peek()
      if (t && (t.k === '*' || t.k === '/')) { p++; a = { t: 'bin', op: t.k, a, b: unary() }; continue }
      if (startsFactor(t)) { a = { t: 'bin', op: '*', a, b: power() }; continue }
      return a
    }
  }
  function unary() {
    const t = peek()
    if (t && t.k === '-') { p++; return { t: 'neg', a: unary() } }
    if (t && t.k === '+') { p++; return unary() }
    return power()
  }
  function power() {
    const base = primary()
    if (peek() && peek().k === '^') { p++; return { t: 'bin', op: '^', a: base, b: unary() } }
    return base
  }
  // A function's argument without parentheses: the next factors up to an operator or another function (sin 2x)
  function bareArg() {
    let a = power()
    while (peek() && (peek().k === 'num' || peek().k === 'var' || peek().k === 'const' || peek().k === '(')) a = { t: 'bin', op: '*', a, b: power() }
    return a
  }
  function primary() {
    const t = toks[p++]
    if (!t) throw new Error('The answer stops too soon.')
    if (t.k === 'num') return { t: 'num', v: t.v }
    if (t.k === 'var') return { t: 'var', n: t.v }
    if (t.k === 'const') return { t: 'const', n: t.v }
    if (t.k === '(') { const a = expr(); take(')'); return a }
    if (t.k === 'fn') {
      let f = t.v, pow = null
      if (peek() && peek().k === '^') {
        p++
        const e = unary()
        if (e.t === 'neg' && e.a.t === 'num' && e.a.v === 1 && ['sin', 'cos', 'tan'].includes(f)) f = `arc${f}`
        else pow = e
      }
      let arg
      if (peek() && peek().k === '(') { p++; arg = expr(); take(')') } else if (startsFactor(peek())) arg = bareArg()
      else throw new Error(`${f} needs something to act on, like ${f}(x).`)
      const node = { t: 'fn', f, a: arg }
      return pow ? { t: 'bin', op: '^', a: node, b: pow } : node
    }
    throw new Error(t.k === ')' ? 'There\'s an extra ")".' : `"${t.k}" is in the wrong place.`)
  }

  const tree = expr()
  if (p < toks.length) throw new Error(toks[p].k === ')' ? 'There\'s an extra ")".' : `I didn't expect "${toks[p].k ?? toks[p].v}" there.`)
  return tree
}

const FN = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: (v) => 1 / Math.cos(v), csc: (v) => 1 / Math.sin(v), cot: (v) => 1 / Math.tan(v),
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, sqrt: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs,
}
export function evaluate(node, vars) {
  switch (node.t) {
    case 'num': return node.v
    case 'var': return vars[node.n] ?? NaN
    case 'const': return node.n === 'e' ? Math.E : Math.PI
    case 'neg': return -evaluate(node.a, vars)
    case 'fn': return FN[node.f](evaluate(node.a, vars))
    case 'bin': {
      const a = evaluate(node.a, vars), b = evaluate(node.b, vars)
      return node.op === '+' ? a + b : node.op === '-' ? a - b : node.op === '*' ? a * b : node.op === '/' ? a / b : Math.pow(a, b)
    }
  }
  return NaN
}

// Does the tree use this variable?
export const uses = (node, n) => (node.t === 'var' ? node.n === n : node.a ? uses(node.a, n) || (node.b ? uses(node.b, n) : false) : false)

// Are two expressions the same function of x (and y)? Tried at several points; both must be defined where the
// answer is. points: [{x, y?}]
export function sameFunction(a, b, points) {
  let compared = 0
  for (const pt of points) {
    const want = evaluate(b, pt)
    if (!Number.isFinite(want)) continue
    const got = evaluate(a, pt)
    if (!Number.isFinite(got)) return false
    if (Math.abs(got - want) > 1e-6 * Math.max(1, Math.abs(want))) return false
    compared++
  }
  return compared >= 3
}

// ---- LaTeX ----
const PREC = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 }
const prec = (n) => (n.t === 'bin' ? PREC[n.op] : n.t === 'neg' ? 1.5 : 5)
const paren = (s) => `\\left(${s}\\right)`
const NAME = { sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', csc: '\\csc', cot: '\\cot', arcsin: '\\arcsin', arccos: '\\arccos', arctan: '\\arctan', ln: '\\ln', log: '\\log' }
export function toLatex(n) {
  switch (n.t) {
    case 'num': return String(n.v)
    case 'var': return n.n
    case 'const': return n.n === 'e' ? 'e' : '\\pi'
    case 'neg': return `-${prec(n.a) <= 1.5 ? paren(toLatex(n.a)) : toLatex(n.a)}`
    case 'fn':
      if (n.f === 'sqrt') return `\\sqrt{${toLatex(n.a)}}`
      if (n.f === 'abs') return `\\left|${toLatex(n.a)}\\right|`
      if (n.f === 'exp') return `e^{${toLatex(n.a)}}`
      return `${NAME[n.f]}${paren(toLatex(n.a))}`
    case 'bin': {
      const { op, a, b } = n
      if (op === '/') return `\\frac{${toLatex(a)}}{${toLatex(b)}}`
      if (op === '^') {
        const base = a.t === 'fn' && a.f !== 'sqrt' && a.f !== 'abs' && a.f !== 'exp' ? `${NAME[a.f] ?? a.f}^{${toLatex(b)}}${paren(toLatex(a.a))}` : null
        if (base) return base
        return `${prec(a) <= 4 || a.t === 'fn' ? paren(toLatex(a)) : toLatex(a)}^{${toLatex(b)}}`
      }
      const L = prec(a) < PREC[op] ? paren(toLatex(a)) : toLatex(a)
      const R = prec(b) < PREC[op] || (op === '-' && prec(b) === 1) ? paren(toLatex(b)) : toLatex(b)
      if (op === '*') {
        // 3x, 2\sin(x), x e^{x}; a dot between two numbers
        const needDot = (b.t === 'num') || (b.t === 'bin' && b.op === '^' && b.a.t === 'num') || b.t === 'neg'
        return `${L}${needDot ? ' \\cdot ' : ' '}${R}`
      }
      return `${L} ${op} ${R}`
    }
  }
  return ''
}
