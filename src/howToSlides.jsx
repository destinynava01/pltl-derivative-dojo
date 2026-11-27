/* eslint-disable react-refresh/only-export-components -- static slide content with small local helpers */
// The "How to play" slides for Derivative Dojo (shown before the game starts). The art uses the same pieces as the real
// game (the dojo, the typed-math preview).
import Dojo from './Dojo'
import MathText from './MathText'
import { DEMO_ROUNDS } from './demoDojo'

function Panel({ children, className = '' }) {
  return <div className={`paper w-full max-w-sm rounded-xl p-4 text-left text-sm text-ink ${className}`}>{children}</div>
}

export const SLIDES = [
  {
    title: 'Climb the belts',
    text: 'Every round is a belt: the power rule, exponentials and logs, the product rule, the quotient rule, the chain rule, and trig. Every right answer breaks a board, and clearing a round earns your team that belt.',
    art: <Panel className="!max-w-md !p-2"><Dojo rounds={DEMO_ROUNDS} broken={8} total={18} color="#22d3ee" /></Panel>,
  },
  {
    title: 'Type the derivative',
    text: 'Type it the way you\'d write it: 6x^2 + cos(x), e^(2x), sqrt(x), ln(x). The box shows what you typed, written out, so you can catch a missing parenthesis. Any correct form counts: you don\'t have to simplify.',
    art: (
      <Panel>
        <p className="font-display text-lg font-bold text-accent">Two partners</p>
        <p className="mt-1 text-muted"><MathText text={'Find $\\dfrac{d}{dx}\\left[x^{3}e^{x}\\right]$.'} /></p>
        <p className="mt-3 rounded-lg border border-line bg-panel px-3 py-2 font-mono text-base font-bold">3x^2 e^x + x^3 e^x</p>
        <p className="mt-2 rounded-lg border border-dashed border-line px-3 py-2 text-center text-lg"><MathText text={'$3x^{2} e^{x} + x^{3} e^{x}$'} /></p>
      </Panel>
    ),
  },
  {
    title: 'One lead fighter at a time',
    text: 'Everyone\'s phone shows the problem, so everyone works it out (bring paper). But one student is the lead fighter and sends the team\'s answer. The role moves to the next teammate after every step, so talk it through first.',
    art: (
      <Panel>
        <p className="font-display text-lg font-bold text-accent">Function inside a function</p>
        <p className="mt-1 text-muted"><MathText text={'Find $\\dfrac{d}{dx}\\left[\\sin(3x + 2)\\right]$.'} /></p>
        <p className="mt-3 text-sm">🥋 <b>Ana</b> is the lead fighter for this step.</p>
      </Panel>
    ),
  },
  {
    title: 'The belts',
    text: 'White (power rule), yellow (exponentials and logs), orange (product), green (quotient), blue (chain), purple (trig and inverse trig), and the optional brown (implicit differentiation) and black (everything at once).',
    art: (
      <Panel>
        <ol className="space-y-1 text-base">
          <li>⚪ <b>Power rule</b></li><li>🟡 <b>Exponentials and logs</b></li><li>🟠 <b>Product rule</b></li><li>🟢 <b>Quotient rule</b></li>
          <li>🔵 <b>Chain rule</b></li><li>🟣 <b>Trig and inverse trig</b></li><li>🟤 <b>Implicit</b> <span className="text-muted">(optional)</span></li><li>⚫ <b>Black belt</b> <span className="text-muted">(optional)</span></li>
        </ol>
      </Panel>
    ),
  },
  {
    title: 'Points',
    text: 'Each step is worth 50 points; every wrong try costs a quarter. Stuck after three tries? You can see the answer and move on, for 0 points (and no board). Every answer goes into your team\'s notes with the reason, so your phone ends up as a study sheet. Finish first for a bonus!',
    art: (
      <Panel>
        <p className="flex justify-between font-display text-lg font-bold"><span>🥇 Team 2</span><span className="text-spike">585</span></p>
        <p className="mt-1 flex justify-between font-display text-lg font-bold"><span>🥈 Team 1</span><span className="text-spike">540</span></p>
        <p className="mt-4 text-center"><span className="stamp text-xl">Black belt</span></p>
      </Panel>
    ),
  },
]

// The guide's own look: paper screens in the dojo
export const SKIN = {
  backdrop: 'bg-[#0d0807]/85',
  panel: 'rounded-xl border border-line bg-card text-ink shadow-2xl',
  glow: false,
  label: 'font-display text-sm font-bold tracking-[0.15em]',
  skip: 'rounded-lg border border-line bg-panel px-3 py-1 text-sm font-bold text-muted hover:bg-hover',
  art: 'lab-bg rounded-xl',
  step: 'text-sm font-bold uppercase tracking-widest text-muted',
  title: 'font-display text-3xl font-bold leading-tight text-accent sm:text-4xl',
  text: 'text-lg leading-relaxed text-ink',
  footer: 'border-t border-line bg-panel',
  check: 'text-sm text-muted',
  back: 'rounded-lg border border-line bg-card px-4 py-2 font-display text-ink hover:bg-hover',
  next: 'rounded-lg bg-[#dc2626] px-5 py-2 font-display text-lg font-bold text-white hover:brightness-110',
  dotOff: '#5a4237',
  launcher: 'rounded-lg border border-line bg-card px-4 py-2 font-display text-sm font-bold text-accent shadow-lg hover:bg-hover',
}
