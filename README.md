# Upscaliq website

Static, SEO-first website for Upscaliq — *Your Business Growth & Technology Partner*.
Built with [Astro](https://astro.build), hosted on Vercel. Enquiries go through a small Vercel function (`src/pages/api/contact.ts`) that emails them via Resend.

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev        # http://localhost:4321 with live reload
npm run build      # production build into dist/
npm run preview    # serve the production build
npm run check:links  # after a build: checks links, anchors, H1s, titles, descriptions, canonicals
```

The enquiry form needs the `RESEND_API_KEY` environment variable (see docs/DEPLOYMENT.md). Without it, the form shows its error message, which is intended: the site never shows success unless the email was actually sent. Use `npm run dev` to test the API locally.

## Where things live

| What | File |
|---|---|
| **Business details, CTA links, social links, GA4 ID** | `src/config/site.ts` (the only place to edit them) |
| Service pillars and service pages (all copy) | `src/data/services.ts` |
| Industry pages | `src/data/industries.ts` |
| Case studies | `src/data/caseStudies.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Design tokens (colours, type, spacing) | `src/styles/global.css` |
| **Motion system** (smooth scroll, reveals, counters, marquee, magnetic buttons) | `src/scripts/motion.ts`; see the attribute list at the top of the file |
| Pinned Qai & Scalai scroll story | `src/components/BrandStory.astro` |
| Stacked colour-block service panels | `src/components/PillarStack.astro` |
| Header / footer / shared components | `src/components/` |
| Page templates | `src/pages/` |
| Logo and Qai / Scalai artwork | `src/assets/` (optimised to WebP at build time) |
| Social share image | `public/og-image.png` (regenerate: `node scripts/make-og.mjs`) |
| Hosting, redirects, security headers | `vercel.json` |
| Enquiry email function | `src/pages/api/contact.ts` |
| Insights articles (Markdown) | `src/content/insights/` |
| AI answer-engine summary | `public/llms.txt` |

### Common edits

- **Add a booking link (Calendly or Google Appointment Schedule):** set `bookingUrl` in `src/config/site.ts`. Every "Book a Discovery Call" button switches from the contact form to the booking page.
- **Turn on Google Analytics:** set `analytics.ga4Id` (e.g. `"G-XXXXXXX"`). Events tracked: `book_discovery_click`, `click_to_call`, `whatsapp_click`, `email_click`, `form_submit`. Form field values are never sent.
- **Add a service page:** add an entry to `services` in `src/data/services.ts` with `kind: 'service'` and a `pillar`. The page, navigation, sitemap and internal links are generated from that entry.
- **Add a case study:** add an entry to `src/data/caseStudies.ts`. Use `type: 'engagement'` only for real Upscaliq client work, and `'experience'` for the founder's earlier career.
- **Animate a new element:** add one of the `data-*` attributes listed in `src/scripts/motion.ts` (e.g. `data-reveal`, `data-split`, `data-count="12"`).
- **Motion and accessibility:** all animation is switched off for visitors who set "reduce motion" in their OS. Without JavaScript the content is fully visible. The pinned story and stacked panels only run on screens 900px and wider; phones get a simple stacked layout.

## Docs

- `docs/DEPLOYMENT.md`: Vercel, Resend form delivery, domain switch, Search Console, GA4
- `docs/SEO-PLAN.md`: what is done for SEO, and the ranking plan for the next 6 months
- **Add an article:** create a Markdown file in `src/content/insights/` (copy an existing one's front matter).
- `docs/OWNER-CHECKLIST.md`: what the owner must confirm or supply before launch
- `docs/QA-REPORT.md`: what was tested and the results
- `docs/ASSUMPTIONS.md`: decisions made on the owner's behalf, for approval
