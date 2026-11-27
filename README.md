# Derivative Dojo

**Calculus 1: the derivative rules, one belt at a time.** Every team climbs the belts, and every right answer breaks a
board on the projector. Each team's fighter wears the highest belt it has earned, and the belt rack fills in as the
rounds are cleared.

## Belts (the leader picks; every team gets its own functions)

1. **White: the power rule:** polynomials, negative and fractional powers, a tangent slope.
2. **Yellow: exponentials and logs:** eˣ, aˣ, ln x, log_b x.
3. **Orange: the product rule.**
4. **Green: the quotient rule.**
5. **Blue: the chain rule.**
6. **Purple: trig and inverse trig:** sin, cos, tan, sec, csc, arctan, arcsin.
7. **Brown: implicit differentiation** (optional): dy/dx at points on a circle, xy = k, and a tilted ellipse.
8. **Black: everything at once** (optional): rules combined, and logarithmic differentiation (xˣ).

**Derivatives are typed the way they'd be written** ("6x^2 + cos(x)", "e^(2x)", "x^x(ln x + 1)"), with a live preview
that writes the typed math out, so a missing parenthesis is caught before sending. The server checks the answer by
trying it at several x values against the true derivative, so **any equivalent form counts**: students don't have to
simplify. Number answers can be fractions ("4/3"). Common slips get their own feedback: the product of the derivatives,
the quotient rule's order switched, a missing inner derivative, cos x′ = +sin x, the power rule on aˣ, typing the
function back.

One student per team is the **lead fighter** and sends each answer; the role rotates every step. Wrong tries cost a
quarter of a step's 50 points; after three, the team can see the answer (0 points, no board). Every game opens with the
how-to slides. Leaders can write scenarios (`/scenarios`) that reviewers approve (`/review`), and report a problem from
the peek or the results.

## Pages

| Path | Who | What |
|---|---|---|
| `/` | Leader | Lobby (teams, belts, clock, scenarios), then the projector with every team's dojo, then the results |
| `/join` | Students | Join with the code, work each derivative, answer when you're the lead fighter |
| `/scenarios` | Leaders | Reword a step or write a question, with a live preview |
| `/review` | Reviewers | Approve leader scenarios, and see a fresh example of every built-in step |

## Backend

The backend lives in the `supabase-backend` repository: the tables `dd_*`, the functions `dd-game` and `dd-play`, the
rules in `_shared/derivativeDojo.ts`, and the expression parser in `_shared/mathExpr.js` (the same file is in this
site's `src/` for the preview). The tests (`_shared/derivativeDojo_test.ts`) check every generated derivative against a
numerical derivative of its function.

## Setup

Copy `.env.example` to `.env.local` with the shared Supabase project's URL and publishable key, then `npm install` and
`npm run dev`. On Vercel, set the same two variables.
