# QA report — 2 December 2026

Tested against the production build (`npm run build` + `astro preview`) on localhost. **The site has not been deployed**, so live form delivery, DNS, HTTPS, analytics and indexing are untested (see "Not yet tested").

## Automated checks (all passing)

| Check | Result |
|---|---|
| Build | 33 pages, no errors |
| Internal links and `#anchors` (`npm run check:links`) | 0 broken |
| Exactly one `<h1>` per page | 33 / 33 |
| Unique `<title>` and meta description per page | 33 / 33, no duplicates |
| Canonical URL on every page | 33 / 33 |
| JSON-LD blocks parse as valid JSON | 126 / 126 |
| Images with an `alt` attribute (decorative images use empty alt) | 37 / 37 |
| Leftover placeholders (`[PLACEHOLDER]`, TODO, lorem ipsum) in page content | 0 |
| `noindex` | Only `/thank-you/` and `/404` |
| `sitemap-0.xml` | 31 URLs; excludes thank-you and 404 |
| `robots.txt` | Allows all, disallows `/thank-you/`, references the sitemap |
| Images | Logo and characters converted to responsive WebP (≈4–24 KB each, down from ≈420 KB JPEGs); width and height set |
| Total build size | 1.9 MB (including all image variants and fonts) |

## Manual browser checks

| Area | Desktop 1440px | Mobile 375px |
|---|---|---|
| Homepage, all 11 sections render | ✅ | ✅ |
| Hero: rotating phrase uses a fixed-height slot (no layout shift); Pause control; static when `prefers-reduced-motion` | ✅ | ✅ |
| Qai & Scalai storyboard auto-advances while visible, can be paused, steps are clickable; shows all scenes without JS | ✅ | — |
| Header dropdowns (Services, Industries); Escape closes; active section highlighted | ✅ | — |
| Mobile menu opens and closes; submenus expand | — | ✅ |
| Mobile quick-contact bar (Call / WhatsApp / Book) | — | ✅ |
| Service, industry and case-study templates | ✅ | ✅ |
| Breadcrumbs | ✅ | ✅ |
| Contact form: empty submit shows 7 inline errors and focuses the first field | — | ✅ |
| Contact form: valid submit with no backend shows an error message with email/WhatsApp fallback. **No fake success.** | — | ✅ |
| Console errors | None, apart from the expected local form `POST /` → 404 (there is no Netlify backend locally) | |

## Accessibility notes
- Skip link, semantic landmarks, labelled navigation regions, `aria-expanded` on all toggles, `aria-current` on the current page.
- FAQs use native `<details>/<summary>` (keyboard-accessible without scripting).
- Visible focus ring (`:focus-visible`, coral outline).
- Body text contrast: ink on cream ≈16:1, burgundy links on cream ≈10:1, champagne on obsidian ≈9:1.
- Form errors are linked with `aria-describedby`, marked with `aria-invalid`, and the send-failure message uses `role="alert"`.
- Moving content (hero rotator, storyboard) has pause controls and respects reduced motion.

## Not yet tested (requires deployment)
- [ ] Form submission reaches Netlify and the notification email reaches `support@upscaliq.com`
- [ ] `tel:` and WhatsApp links on a real phone
- [ ] HTTPS, apex → www redirect, security headers
- [ ] PageSpeed Insights / Core Web Vitals on the live URL
- [ ] GA4 events in DebugView (once an ID is supplied)
- [ ] Search Console indexing
- [ ] Rich Results Test on the live URLs
- [ ] Screen-reader pass (VoiceOver / NVDA) and testing on real devices: iOS Safari, Android Chrome

## Motion update (v2): checked in the browser
- Hero: headline word reveal, ticker-style phrase rotation (Pause control kept), character cards and tags animate in, pointer parallax, and the hero recedes on scroll ✅
- Amber marquee reacts to scroll speed and direction ✅ · Statement words light up while scrolling ✅ · Fact counters count up ✅
- Problem cards: staggered entrance, colour fill and arrow turn on hover/focus ✅
- Qai & Scalai story: frame grows to full width, pins, and steps through 6 scenes (problem chips → arrival → map → plan → implementation bars → growth chart), with the scene counter updating in both scroll directions ✅
- Pillar panels stack with sticky positioning; the panel underneath scales and dims ✅
- Industry rows fill amber on hover; work cards tilt; magnetic CTAs; header hides when scrolling down and returns when scrolling up ✅
- Mobile (375px): no horizontal overflow; story and panels fall back to stacked layouts ✅
- No console errors. Link and metadata check still passes (33 pages).
- Not verified by test: an actual OS-level "reduce motion" setting (the code path is guarded) and performance on low-end phones. Run PageSpeed after deployment.

## Hero update (v3): orbit hero
- Headline shortened to "Looking for [pillar]? You're at the right place." The five pillar names rotate in the headline.
- Orbit: Upscaliq hub ("One partner · Five pillars"), five pillar chips circling on the outer ring (each links to its pillar page), and Qai and Scalai on the inner ring.
- The highlighted chip stays in sync with the headline word, and hovering a chip switches the headline to it (verified in the browser). The orbit pauses on hover or focus. The Pause button stops both the headline and the orbit.
- Mobile 375px: headline wraps at full size; chips become icon circles (full names kept for screen readers); no horizontal overflow ✅
- Reduced motion: orbit rotation and pulse disabled in CSS; the first pillar is shown statically.

## v4: new hero, header, form and section order
- **Hero ("growth chart"):** five pillar bars rise, a growth line draws across them, and Qai hops onto the pillar named in the headline. Scalai's bubble explains that pillar, and the headline word swaps with a letter blur-in effect and an amber underline that redraws. Hovering a bar or focusing it with the keyboard switches the pillar. Pause control included; the animation pauses when the tab is hidden. Verified ✅
- **Header:** "Let's talk" pill (left) opens a slide-in drawer with the short form (native dialog: Esc and backdrop close it, focus stays inside). Centred logo. "Menu" pill (right) expands sideways on desktop and opens a full-screen sheet on mobile. Verified ✅
- **Floating LinkedIn and WhatsApp buttons** (bottom right), with tooltips and a WhatsApp pulse. The old mobile bottom bar was removed ✅
- **Form:** name, country code (Indian default, priority markets first) + phone, optional email, message. Empty submit shows 3 errors and focuses the first; a short phone number is rejected; with no backend, the honest error message shows (no fake success) ✅
- **Homepage order:** Hero → Challenges → Five ways → Business context → Practical experience → Why Upscaliq (statement + counters + reasons) → Testimonials → Let's talk (form) ✅
- Mobile 375px: no horizontal overflow; bar icons hide when the chart is narrow so the labels fit ✅

## v5: premium hero and challenges
- **Hero "engagement board"** replaces the hopping-mascot chart. Five pillar tabs (WAI-ARIA tabs: arrow keys, Home and End) with per-tab timer bars that auto-advance every 5.5s; pauses on hover, when the tab is hidden, or with the pause button. Each pillar shows its real deliverables, an illustrative "outcome focus" trend that morphs between pillars (no numbers claimed), and a 5-step process tracker. Team avatars: Qai, Scalai and the founder. Verified on desktop and 375px ✅
- **Challenges:** numbered list plus a sticky detail panel on desktop, activated by scroll, hover or keyboard focus; cross-fades with staggered "how we help" items. On mobile the active row expands inline. Verified ✅
- No console errors; link and metadata check passes (33 pages).

## v6: speed and clarity review
- **Hero speed:** hero text is revealed by CSS on first paint (no longer waits for the animation script). Largest content paint measured at about 160 ms locally. The pillar cycle is now 4 s per pillar (was 5.5 s), with a faster word swap.
- **Clarity:** the hero subheadline now says plainly what we sell ("win more customers, fix how work gets done, build digital products and put AI to work — and we stay to implement it").
- **New "How it works" section:** free discovery call → assessment & roadmap (fixed scope) → build & implement → measure & improve, plus three ways to engage (project, monthly advisory, team AI training). The progress line draws as you scroll.
- **New homepage FAQ:** 5 plain-language questions, the first open by default, with FAQPage structured data.
- **Consistency:** case-study cards use colour covers site-wide; 3-column grids no longer stretch a single card full width; inner page headers have the same grid texture as the homepage; alternating section backgrounds for clearer separation.
- Verified desktop 1440px and mobile 375px; no console errors; link and metadata check passes.

## v7: clean hero (Mobeius-style quality)
- New hero `HeroClean.astro` replaces the engagement board: soft lilac-to-ivory gradient, bold headline with one rotating crimson pillar word (same typeface, quick fade and rise every 2.2 s), short subtext, two CTAs and three ticks.
- Right side: Upscaliq hub on thin rings with five white pillar chips joined by fine lines. The chip for the headline word is highlighted and its line animates; hovering or focusing a chip switches the word. Chips float gently; a pause button stops all motion; still under reduced motion.
- Mobile: chips become icon circles (full names kept for screen readers); the headline word stays on one line with no gap. No overflow, no console errors; link check passes.
