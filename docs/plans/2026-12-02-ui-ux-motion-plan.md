---
title: UI/UX and motion plan for flowstate.net.nz
purpose: End-to-end plan to apply Johan's 12 interaction principles to the public site, with testable acceptance criteria and a verifier loop
read_when: building or reviewing the UI/motion work
updated: 2026-12-02
owner: Johan
status: done 2026-12-02 (D64): verifier green on round 6, merged into staging; follow-ups in section 7
---

# UI/UX and motion plan

## 1. Goal and guardrails

Make the site feel responsive and alive where a person acts (book, sign up, send, answer), and calmer everywhere else. Seven of the ten principles become motion features; three (Hick, Fitts, Doherty) are structural cuts, sizing and speed.

Guardrails, which every phase must keep:

- **SEO first.** The site exists to be found. No change to copy, headings, URLs, schema or `noindex` flags. LCP, CLS and INP must not get worse (budget in §6).
- **Content never hidden by JS.** Keep the `Reveal` rule: hidden states live in CSS behind the `.js` class; with JS off or blocked, everything renders and every form still submits.
- **Reduced motion.** Under `prefers-reduced-motion: reduce` every animation in this plan is off; state changes still happen instantly and are still announced.
- **Netlify Forms keep working.** The contact form stays a server-rendered form in the deployed HTML (Netlify's parser needs it).
- **No new runtime dependencies.** `motion` (v13) is already installed; CSS first, `motion` only in existing client islands for layout morphs and springs. JS budget +8 KB gzip at most.
- **No prices, percentages or new claims (D06).** This is a UI change; no copy changes beyond button and state labels.

## 2. The 12 principles, mapped to this site

| # | Principle | Where on this site | What we build | Acceptance criterion (testable) |
|---|---|---|---|---|
| P1 | Pulse to confirm success | Email signup (`EmailSignup`), contact form, pack waitlist, quiz answer | On success, the confirmed element does one scale pulse (1 → 1.04 → 1, 320 ms) with a sky ring that expands and fades. Text says what happened ("You're on the list. Check your inbox"), never just "Saved" | Success state shows a pulse once, never loops; `role="status"` text announced; reduced-motion: no pulse, same text |
| P2 | Expand the same element, don't swap | The submit button of each form becomes its own confirmation panel | Button grows (width/height via `motion` `layout`) into the confirmation card; same DOM node, same position anchor; focus moves to the panel | The confirmation is the same shell element as the button (one node, checked in the browser) and animates continuously from the button's box to its final box, with no jump or remount; where the button sat beside an input (desktop footer sign-up), the panel grows from the button's box across the freed width |
| P3 | Crossfade icons with a blur | Submit arrow → spinner → check; FAQ `+` → `−`; nav "Book" arrow on hover | Two stacked icons: outgoing `opacity 1→0, blur 0→4px, scale 1→0.8`, incoming the reverse, 180 ms, overlapped | No frame where both are at full opacity or both are absent; no layout shift (icon box fixed size) |
| P4 | Rubber band past the edge | Horizontal card rails on mobile: the ladder (3 cards), blog and guide card lists on `/blog/` and `/guides/` when shown as a rail at < 768 px | Native `scroll-snap` rail; at either end, drag past the edge gives resistance (displacement = overscroll × 0.35, capped at 64 px) and springs back (stiffness 400, damping 30) | Overscroll at either end moves ≤ 64 px and returns to rest in < 500 ms; vertical page scroll is never captured |
| P5 | Reveal with mass: wipe, not just fade | Section headings, the ladder, the roadmap card, blog hero | New `Reveal variant="wipe"`: `clip-path: inset(0 100% 0 0) → inset(0 0 0 0)` plus 8 px rise, 560 ms, `--ease-out-soft`; fades stay for body text | Wipe only on headings/cards (≤ 1 per viewport at a time); text is in the DOM and readable with JS off |
| P6 | Stage the focus: dim the rest | Hero load sequence; FAQ accordions on `/questions/`; ladder cards on hover/focus; contact form while a field is focused | Hero: eyebrow → H1 → sub → CTA, 80 ms stagger, CTA last and loudest. Open FAQ item: siblings drop to 55 % opacity. Hovered ladder card: others 70 %. Focused field: other fields 85 % | Only one "loud" element per viewport at any time; dimmed items stay ≥ 4.5:1 contrast (checked) and stay clickable |
| P7 | Frequency of use: the more you use it, the less it animates | Repeat visitors; nav; buttons | A tiny `useVisitTier()` (localStorage, try/catch, no cookie, no analytics): visit 1 gets the full hero sequence and wipes; visit 2–4 gets fades only; visit 5+ gets none except feedback (P1–P3). Nav and buttons only ever get hover/press micro-states (≤ 150 ms) | Clearing storage restores the first-visit sequence; with storage blocked the site behaves as visit 2 (calm, not broken) |
| P8 | Fitts's law: big and close | Primary CTA, mobile nav, form controls | Mobile: sticky bottom "Book a free call" bar (full width, 56 px tall, thumb zone), appears after the hero CTA scrolls out, hides on the contact page; every tap target ≥ 44×44 px; nav links get padding to 44 px height | Axe/hand check: no interactive element < 44×44 px on mobile; sticky bar never covers form fields or the footer CTA |
| P9 | Hick's law: cut the menu | Top nav (7 links + CTA, wrapping onto 2 rows on mobile) | Cut to 4 links + CTA (see decision Q1). Moved links stay in the footer, so no page loses its internal link | Top nav ≤ 4 links + 1 CTA; every removed link still linked from the footer on every page; mobile nav fits one row at 375 px |
| P10 | Doherty threshold: respond < 400 ms | Every click/tap and submit | Press state within 1 frame (`:active` scale 0.97); submit shows the spinner icon immediately (P3) and the server answer replaces it; Next `<Link>` prefetch kept on; no handler blocks the main thread > 50 ms | INP < 200 ms on the homepage and contact page (lab); visual response to any tap < 100 ms; submit feedback < 400 ms |


## 3. Foundations (phase 1)

1. **Motion tokens** in `globals.css` `@theme`: durations `--dur-micro 150ms`, `--dur-base 220ms`, `--dur-feedback 320ms`, `--dur-entrance 560ms`; easings `--ease-out-soft` (exists), `--ease-spring` (CSS `linear()` approximation for springs). One file, no magic numbers in components.
2. **`src/lib/motion.ts`**: `useVisitTier()`, `prefersReducedMotion()`, spring presets for `motion`.
3. **`Reveal`**: add `variant: "fade" | "wipe"` and respect the visit tier. Keep the "never hidden by JS" property.
4. **`IconSwap`** component (P3) and **`Pulse`** utility class (P1).
5. **`MorphButton`** client component (P2 + P1 + P3): idle → sending → done/error, one node.

## 4. Phases

| Phase | Work | Files (main) | Depends on |
|---|---|---|---|
| 0 | This spec + `D64` decision row (Johan's site/UI call, D02/D22) | `docs/plans/`, `docs/decisions.md` | your answers |
| 1 | Foundations (§3) | `globals.css`, `src/lib/motion.ts`, `Reveal.tsx`, new `IconSwap.tsx`, `MorphButton.tsx` | 0 |
| 2 | Hick + Fitts: nav cut, footer links, tap targets, sticky mobile CTA | `src/lib/site.ts`, `SiteNav.tsx`, `SiteFooter.tsx`, new `StickyCall.tsx`, `CallButton.tsx` | 1 |
| 3 | Feedback: email signup, contact form (in-place confirm if approved), pack waitlist, quiz answer pulse | `EmailSignup.tsx`, `ContactForm.tsx` (+ small client wrapper), `pack/PackWaitlist.tsx`, `essentials/EssentialsQuiz.tsx` | 1 |
| 4 | Staging and entrances: hero sequence, wipe reveals, FAQ dim, ladder dim | `src/app/page.tsx`, `questions/page.tsx`, `AnswerPage.tsx`, `BlogPost.tsx` | 1 |
| 5 | Rubber band rails on mobile (ladder, blog and guide lists) | new `Rail.tsx`, `page.tsx`, `blog/page.tsx`, `guides/page.tsx` | 1 |
| 6 | Verification loop (§5) | scratch scripts, no repo test infra unless approved | 2–5 |
| 7 | Ship: PR into `staging`, Netlify preview check, `status.md` entry | — | 6 green |

Phases 2–5 touch separate files after phase 1 lands, so they run as parallel subagents on one branch, one writer per file set.

## 5. Verification (the loop)

An independent verifier subagent, given only this spec, the diff and the preview URL (not my conclusions), checks every acceptance criterion in §2 and §6 and returns PASS/FAIL per row with evidence (screenshot, measurement, or line reference). Any FAIL → fix → a fresh verifier run. Success is declared only when a verifier returns all PASS. Checks:

- Each principle's criterion, in the browser at 375 px and 1280 px, light ground and dark ground.
- Reduced-motion on: no animation, all states reachable.
- JS off: every page renders fully, contact and email forms submit natively.
- Storage blocked: no errors, calm tier.
- Lighthouse (mobile) on `/`, `/contact/`, `/questions/`, one blog post: LCP, CLS, INP/TBT not worse than `main` (budget §6); a11y score not lower.
- `npm run build`, `npm run lint`, `npm run check:posts` pass; no copy, schema, URL or robots changes in the diff (diff scan).
- Netlify form detection still finds the `contact` form in the built HTML.

## 6. Budgets

- LCP: no worse than `main` + 100 ms (lab, mobile). CLS: ≤ 0.02 and not worse than `main`. TBT: no worse than `main` + 30 ms.
- JS: ≤ +8 KB gzip on any route; no new dependency.
- Contrast: every dimmed state ≥ 4.5:1 for text.

## 7. Out of scope (recorded, not done)

New copy, new pages, a hamburger menu, page-transition animations between routes (cost to LCP/SEO outweighs the gain), dark mode, sound (except the existing quiz `SoundButton`). The hand-written static pages under `public/` (/workflow-diagnostic/, /quoting-privacy/) are outside the Next app and this pass; verifier round 5 found tap targets under 44 px there (wordmark 87×27, FAQ summaries 27 px, footer links 16 px), recorded as a follow-up; fixed in PR #137 (2026-12-02), along with removing `motion`, the RSC prefetch 404s and the unused preloads.

## 7a. Amendments after verifier round 1 (2026-12-02)

What the site turned out not to have, or what changed in how a criterion is met. The acceptance criteria above still apply to everything that exists.

- **No `motion` in the bundle.** Loading `motion/react` in the footer sign-up put about 40 KB gzip on every route, five times the budget. P2 is met on the Web Animations API (`src/components/useMorph.ts`): the same shell node takes its final layout at once and a `clip-path` inset animates its visible shape from the button's box (and pill radius) to the panel's over 320 ms, then the pulse. Animating width and height instead reflowed the footer's auto-width column and made the end box jump (verifier round 2). "The box" in the P2 criterion is the visible, clipped shape. The `motion` package stays installed but unused, as it was on `staging` before this work.
- **No `src/lib/motion.ts`.** The visit tier (P7) is set by the inline head script as `data-tier` on `<html>`, and the CSS reads it; a hook would only re-read the same value after hydration.
- **No accordions exist.** `/questions/` and the answer pages show every answer open, so the FAQ parts of P3 (`+` → `−`) and P6 (dim the siblings of the open item) have nothing to apply to. Not built; adding accordions would hide answer text, against the SEO guardrail.
- **No nav arrow.** The Book button has no arrow icon, and adding one is a design change outside this plan; the nav part of P3 is dropped. P3 applies to the submit icons (arrow → spinner, spinner → check on the panel) and the quiz sound button.
- **No rails on `/blog/` and `/guides/`.** Both lists are single reading columns on phones, not horizontal card rows; turning them into rails would hide items off screen. P4 applies to the home page ladder.
- **Tap targets (P8).** A control may reach 44 × 44 px through an invisible hit area (a centred `::after`, as on the funnel pages' wordmark, logo and FAQ summaries) rather than its painted box; the criterion is the area that takes the tap. Links inside running text are exempt, as in WCAG 2.5.8.
- **Wipe pre-state.** The hidden state before a wipe is opacity 0, not a full clip: a fully clipped box has no visible area and IntersectionObserver never reports it. The clip runs only as the entrance keyframe.

## 8. Decisions needed before running autonomously

Answered by Johan in session 2026-12-02 (recorded as D64):

1. Structural changes: all four are in. Top nav cut to 4 links (AI for electricians, How it works, Guides, Blog) plus the Book CTA, with Questions, About and Contact in the footer; sticky mobile CTA; in-place contact confirmation with the no-JS path to `/contact/thanks/` kept; the same patterns on `/essentials/`, `/pack/` and `/live/`.
2. Autonomy: after an all-green verifier and a Netlify preview check, merge the PR into `staging`; it goes out with the next weekly release (Mon 7 Dec) unless Johan holds it.
3. Tooling: Playwright and Lighthouse as dev dependencies only, for the verifier.
