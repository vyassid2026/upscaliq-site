# Upscaliq website enhancement brief, v2

Revision of *Upscaliq Website Enhancement & Claude Build Brief* (December 2026). v1 rated **6.5/10**. This version keeps v1's positioning, honesty rules and brochure journeys. It adds what v1 left out: what the site already has, an exact URL map, decisions where v1 was ambiguous, the inputs only the owner can supply, conversion mechanics and pass/fail acceptance criteria.

Nothing in section 4 ships until the owner approves this document. Nothing reaches production until the owner approves the preview (section 9).

---

## 1. Why v1 scored 6.5

| Area | v1 score | Problem | Fixed in |
|---|---|---|---|
| Honesty and evidence rules | 9.5 | Strong. Kept as is. | — |
| Brochure journeys | 8.5 | Good spec, but no PDF exists, no bot-protection provider is named, and the lead is thrown away (no notification to the founder) | §6 |
| Positioning | 7 | The suggested hero headline is generic and fails v1's own 5-second test: it never says "consulting + technology" | §3 |
| Grounding in the current site | 4 | Written as if the site were empty. The repo already has 5 pillar pages, 7 service pages, 4 industry pages, 6 case studies, 3 articles and a working Resend form. v1 never says which pages are kept, merged or redirected | §2, §4 |
| Measurability | 5 | "Understands within five seconds" and "Lighthouse checks complete" can't be passed or failed | §8 |
| Growth / conversion | 5 | No booking link exists, so the primary CTA ("Book a Discovery Call") lands on a form. No analytics plan, no follow-up path for brochure leads, and the 10-day offer has nowhere to live | §5, §6 |
| Owner inputs | 4 | v1 asks Claude to "confirm" facts only the owner knows (QuickLead role, Mobius URL, permissions). Claude can't confirm these and must not guess | §7 |

---

## 2. What exists today (audit of `main` @ 2f850d5)

- **Stack:** Astro 5, static output, Vercel (Git integration: a push to `main` deploys to production). GSAP + Lenis motion, honouring reduced-motion. **Keep it.** Nothing justifies changing the stack.
- **Services:** 5 pillars (`business-growth-revenue-strategy`, `digital-presence-demand-generation`, `business-process-transformation`, `product-technology-solutions`, `ai-intelligent-automation`) + 7 services, all generated from `src/data/services.ts`.
- **Other routes:** `/work/` (6 case studies: 1 Upscaliq engagement, 5 labelled "Founder experience"), `/industries/` (4), `/insights/` (3 articles), `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/sitemap/`, `/thank-you/`, `/404`.
- **Working and must not regress:** `/api/contact/` (Resend; only shows success if the email really sent), the apex→www redirect, security headers, sitemap, `llms.txt`, `npm run check:links`, the engagement-vs-experience labelling of case studies.
- **Qai & Scalai:** a pinned scroll story (`BrandStory.astro`). v1 says they must not dominate → it moves below the proof sections and gets shorter (§4.3).

---

## 3. Positioning and hero (replaces v1 §1 and the hero in §4)

Positioning stays: **Business Consulting & Technology Solutions Partner.**

The v1 headline, "Turn Business Challenges Into Working Solutions", could belong to any IT agency. The H1 must name **both halves** of the offer. Owner picks one:

| | H1 | Sub-line |
|---|---|---|
| **A (recommended)** | Business consulting that doesn't stop at the slide deck. | We fix how your business runs, then build the software, AI and growth systems to run it, with one team accountable for both. |
| B | We understand the business. Then we build the technology. | Process consulting, business analysis, product development and AI automation for startups, SaaS teams and growing SMEs. |
| C (v1, kept as fallback) | Turn business challenges into working solutions. | We help businesses improve processes, build digital products, integrate AI and implement technology that delivers practical business value. |

CTAs: **Book a Discovery Call** (primary) · **See our work** (secondary) · a text link to **Download the brochure (PDF)**.

Trust strip: "Founder: 11+ years across enterprise SaaS implementation, consulting, pre-sales, product management and business analysis." It is labelled as founder experience and never presented as team tenure.

---

## 4. Information architecture and URL map

### 4.1 Navigation

Home · Services · Why Upscaliq · Case Studies · Insights · Contact · [Book a Discovery Call]. A brochure link sits in the header menu panel and the footer.

To protect URLs, labels change and paths stay: "Why Upscaliq" → `/about/`, "Case Studies" → `/work/`. Industries leaves the top nav but its pages stay live and are linked from the Industry-Specific service (§4.2), which avoids two competing industry hubs.

### 4.2 Services: 2 divisions, 11 categories

Pages that map one-to-one keep their URL and get new titles and content. Merged or renamed pages get a 301 in `vercel.json` (with trailing slash), and each redirect is tested.

| # | Division | Category (page title) | URL | Source |
|---|---|---|---|---|
| 1 | Consulting | Business Process & Operational Consulting | `/services/business-process-transformation/` | kept, rewritten |
| 2 | Consulting | Business Analysis & Product Consulting | `/services/business-analysis-documentation/` | kept, rewritten |
| 3 | Consulting | Software Implementation Consulting | `/services/implementation-consulting/` | kept |
| 4 | Consulting | Pre-sales & Sales Consulting | `/services/sales-enablement-presales/` | kept, absorbs sales content from `business-growth-revenue-strategy` |
| 5 | Consulting | Industry-Specific Business Solutions | `/services/industry-solutions/` **new** | hub over the 4 `/industries/*` pages |
| 6 | Consulting | Marketing Strategy & Growth Consulting | `/services/marketing-growth-consulting/` **new** | merges `business-growth-revenue-strategy` + `digital-presence-demand-generation` → **301 both** |
| 6a | Consulting | SEO, GEO & AEO (sub-page of 6) | `/services/seo-geo-aeo/` | kept; distinct, non-thin content |
| 7 | Product & AI | SaaS & Custom Product Development | `/services/saas-custom-product-development/` **new** | from `product-technology-solutions` → **301** |
| 8 | Product & AI | MVP Development & Prototyping | `/services/mvp-product-development/` | kept |
| 9 | Product & AI | AI Integration & Product Enhancement | `/services/ai-integration-product-enhancement/` **new** | from `ai-intelligent-automation` → **301** |
| 10 | Product & AI | Business Workflow Automation | `/services/ai-workflow-automation/` | kept |
| 11 | Product & AI | Website & Digital Product Development | `/services/website-development/` | kept |

Four redirects in total. The case studies, `llms.txt`, the homepage and every internal link that points to the four old slugs get updated, and `check:links` must pass.

### 4.3 Homepage order

1. Hero (§3) → 2. Trust strip → 3. Problem recognition (8 symptoms from v1) → 4. Two divisions with all 11 links → 5. What we deliver (named artefacts: process maps, SOPs, BRD/FRD/SRS, roadmap, prototype, automation workflow, website, sales assets) → 6. How we work: Understand → Assess → Design → Implement → Measure & Improve → 7. Selected work (**only approved items**, §7) → 8. The 10-day AI transformation offer (one card, §5) → 9. Why Upscaliq → 10. Testimonials → 11. Insights (3 latest) → 12. Qai & Scalai (shortened) → 13. Final CTA with form + brochure → Footer.

### 4.4 Service page template (all 11)

Outcome-led hero + service CTA · symptoms the buyer recognises · who it's for · how the engagement works (phases) · specific deliverables · client responsibilities, assumptions and exclusions · "timeline set after scoping" (no fixed durations) · one relevant case study or labelled founder experience · 4–6 service-specific FAQs (FAQPage schema) · CTA + brochure link. Each page has at least 500 words of unique copy, and a near-duplicate check runs between pages.

---

## 5. Conversion mechanics (new)

- **Booking link is a launch blocker.** While `bookingUrl` is null, "Book a Discovery Call" opens a form, which breaks the promise in the label. Owner supplies a Calendly or Google Appointment Schedule URL. If none arrives, the label becomes "Request a Discovery Call".
- **10-day AI transformation** gets its own page, `/services/ai-integration-product-enhancement/#10-day-programme` (no new URL). It is framed as one fixed-scope offer and states that other engagements are scoped individually.
- **Every service page ends with two exits:** book a call (high intent) or get the brochure (low intent).
- **Analytics events** (they fire once a GA4 ID exists; until then they're no-ops): `brochure_download`, `brochure_email_submit`, `brochure_email_success`, `brochure_email_error`, plus the existing `book_discovery_click`, `form_submit`, `whatsapp_click`. No personal data goes into events. Traffic and conversion numbers are never reported unless GA4 or Search Console data actually exists.

---

## 6. Brochure: two journeys (tightens v1 §7)

**A. Download:** `/upscaliq-capability-brochure.pdf` (served as `application/pdf`, aiming under 5 MB). Button text: "Download brochure (PDF, x MB)". Tested on desktop Chrome, iOS Safari and Android Chrome.

**B. Email me the brochure:** a new `/api/brochure/` function using the same pattern as `/api/contact/`.
- Fields: email (required), name (optional), an **unticked** optional checkbox "Also send me occasional Upscaliq insights", and a honeypot field.
- Copy: "Get the Upscaliq capability brochure in your inbox. Enter your email and we'll send you the PDF. We use your address to send it and to let our founder know you asked; nothing else unless you tick the box."
- Server: email validation, a **Cloudflare Turnstile** check (free; needs `TURNSTILE_SECRET_KEY` in Vercel), and a per-IP throttle. Durable rate limiting would need a KV store. Turnstile + honeypot is the proposed baseline instead.
- Delivery: Resend sends a **secure link** to the PDF (better inbox placement than a large attachment), plus the PDF attached if it is under 2 MB. A second, internal email goes to `support@upscaliq.com` so the founder can follow up personally. This is disclosed in the copy above and in the Privacy Policy. Nothing is stored beyond Resend's own delivery log.
- UI states: sending / sent ("Check your inbox") / failed with Retry. Success is never shown unless Resend accepted the send. No `mailto:` fallback.
- Tests: received in Gmail, Outlook and one mobile client, with the From domain verified in Resend.

---

## 7. Owner inputs (Claude cannot invent these)

**Blockers. Without them the matching feature is hidden, not faked:**

| # | Input | Used for |
|---|---|---|
| 1 | Approved brochure PDF | Both brochure journeys. Without it, the brochure feature stays hidden |
| 2 | Booking URL | Primary CTA (§5) |
| 3 | For **each** of QuickLead, Dr Mechanix, Vision Agrotech, Mobius, Guilty Habits, the aggregator platform: Upscaliq's exact role, status (live/pilot/internal), live URL, permission to name the client, permission + files for screenshots, and any outcome you can evidence | Selected work and case studies. Any project with a missing answer is left out |
| 4 | Testimonial permission for Parth Solanki, Vishal Rana, Harsh Patel | Testimonials |
| 5 | Confirmation of the 10-day metrics (70% / 50% / 30%, 12+ → 6 tools) | Offer + case study |
| 6 | Business address for the footer, **or** a decision to keep "Headquartered in India" | Footer (v1 asks for an address; none is on file) |
| 7 | Hero choice A / B / C (§3) | Homepage |

**Configuration (in Vercel, never in code):** `RESEND_API_KEY` (check it's still set), a verified sending domain, `TURNSTILE_SECRET_KEY` + site key, and the GA4 ID (optional).

**Access:** Claude needs push access to `vyassid2026/upscaliq-site` to open a preview branch. In an earlier session pushes were refused (HTTP 403).

---

## 8. Acceptance criteria (pass/fail; replaces v1 §11)

| # | Criterion | How it's measured |
|---|---|---|
| 1 | Hero states consulting **and** technology | H1 + sub-line contain both; owner sign-off |
| 2 | All 11 categories reachable in ≤2 clicks from any page | Header panel + `/services/` hub |
| 3 | Service pages are unique | ≥500 words each; no two pages share >30% of sentences |
| 4 | Redirects work | All 4 old URLs return a single 301 to the new URL with trailing slash |
| 5 | No broken links or missing metadata | `npm run check:links` passes: one H1, unique title/description, canonical on every page |
| 6 | Structured data is valid | Organization, WebSite, BreadcrumbList, Service, Article, FAQPage parse without errors in schema.org validator |
| 7 | Performance (mobile Lighthouse, preview URL) | Performance ≥ 90, Accessibility ≥ 95, SEO = 100, Best Practices ≥ 95; CLS < 0.1 |
| 8 | Keyboard and screen reader | Header, drawer, forms and accordions fully operable by keyboard with visible focus; forms labelled with useful errors |
| 9 | No console errors | Playwright run across every route at 375 px and 1440 px |
| 10 | Brochure A | PDF downloads on 3 browsers |
| 11 | Brochure B | Delivered to Gmail + Outlook; failure state shown when the key is removed; bot submission rejected |
| 12 | Contact form not regressed | Test enquiry arrives |
| 13 | Evidence | Every client name, metric, screenshot and testimonial matches an approved item in §7; anything else is absent |

---

## 9. Release sequence and approval gates

1. **Gate 1: owner approves this brief** and answers §7.
2. Branch `site-v2` → implement → `npm run build` + `check:links` + Playwright QA.
3. Push the branch → Vercel creates a **preview URL**. Run criteria 4–12 against it.
4. **Gate 2: owner reviews the preview** on phone and desktop.
5. Merge to `main` → production deploy. Smoke-test the live www domain: home, 3 service pages, 1 redirect, both brochure journeys, contact form.
6. Release report (`docs/RELEASE-v2.md`): change log, route list, redirect table, test results, deployment ID, open items. Publication is not claimed until the live URL has been checked.

Rollback: Vercel "Promote previous deployment" (see `docs/DEPLOYMENT.md`).
