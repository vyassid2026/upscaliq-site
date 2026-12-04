# Owner-input checklist

Everything here needs confirming before the site goes live. Values marked **In use** are already on the site; tick them once you have checked them.

## Business details (`src/config/site.ts`)

| Item | Current value | Status |
|---|---|---|
| Trading / legal name | `Upscaliq` | **Confirm** the exact legal name for the footer, Privacy Policy and Terms |
| Business email | `support@upscaliq.com` | In use. Matches the current site. (Your message said "suppprt@"; I treated that as a typo.) |
| Phone | `+91 98987 15528` | In use. **Confirm** that it is OK to publish and that calls will be answered |
| WhatsApp | `+91 98987 15528` | In use. Same number as the current site |
| Business hours | Mon–Sat, 9 am–5 pm IST | In use. Taken from the current site |
| Location line | "Headquartered in India" | No street address is published. Add a city or address only if you want to |
| Calendar booking URL | *not set* | **Supply** a Calendly or Google Appointment Schedule link. Until then, booking buttons go to the contact form |
| LinkedIn | linkedin.com/company/upscaliq | In use. Taken from the current site |
| Instagram | instagram.com/upscaliq | In use. Taken from the current site |
| Founder personal LinkedIn | *not set* | Optional |
| GA4 Measurement ID | *not set* | Supply when ready (see DEPLOYMENT.md) |

## Content approvals

- [ ] **Founder bio** (homepage and About page). Based on the draft in the brief and the current site: "11+ years across enterprise software implementation, business analysis, product management and delivery, presales…". Check the wording and years.
- [ ] **Founder photo.** None is used yet. Supply one if you want it on the About page.
- [ ] **Testimonials:** Parth Solanki, Vishal Rana and Harsh Patel (copied from the current site, with spelling lightly corrected). Confirm each person agreed to have their name published. Star ratings and review schema are deliberately omitted.
- [ ] **10-day SaaS case study metrics** (70% / 50% / 30% time saved, 12+ → 6 AI tools). These come from the current site and are labelled "reported by the client's teams". Confirm they are accurate and approved. The "50% cost savings for directors" figure from the current site was left out because its meaning was unclear.
- [ ] **Founder-experience case studies (5):** lead management, pharma field-force, AI-enabled sales product, RFID asset management and e-learning. They are written from the brief's themes and labelled "Founder experience", not Upscaliq engagements. Check each one's role description and wording, and confirm nothing identifies a former employer or client. Quicklead is **not** named.
- [ ] **Partner-delivered work.** Pages say engineering and paid-media execution are delivered through vetted partners. Confirm this matches how you deliver.
- [ ] **Indicative budget bands** in the form (Under ₹1 lakh … Above ₹15 lakh). Adjust them, or remove the field.
- [ ] **Qai and Scalai.** The existing artwork from upscaliq.com is used as-is. The brand-story section is a storyboard; supply the final cinematic animation when it's ready (see README).
- [ ] **Privacy Policy and Terms.** Written for this site with reference to India's DPDP Act 2023, but they are **not legal advice**. Have them reviewed.

## Brief v2 inputs (site works without them; each feature stays hidden until supplied)
- [x] **Brochure PDF**: v6 added as `/public/upscaliq-capability-brochure.pdf` (still uses the old 5-pillar structure; replace with v7 when ready). Originally: put the approved file in `/public`, then set `site.brochure.pdf` and `sizeLabel`. This turns on the hero text link, the footer/menu links and the homepage download.
- [ ] **Email-the-brochure**: create a Cloudflare Turnstile widget. Set `site.brochure.turnstileSiteKey`, and add `TURNSTILE_SECRET_KEY` in Vercel (plus `RESEND_API_KEY`, already used by the contact form).
- [ ] **Booking URL**: set `site.bookingUrl` (Calendly / Google). Until then "Book a discovery call" goes to the contact form.
- [ ] **Testimonial permissions**: written OK from Parth Solanki, Vishal Rana and Harsh Patel to show name and role (already live; confirm or tell us to anonymise).
- [ ] **Portfolio details**: approve which case studies can name the client or show numbers.
- [x] **Office address**: 1558, Dhanlaxmibhuvan, Shahibaug Road, Ahmedabad 380004 (footer, contact page, Organization schema).
- [ ] **Duplicate Vercel project** `project-7wsy6`: confirm and delete it if unused.

## Not built yet (future phases, deliberately left out of navigation)

- **Insights / blog.** The current site lists six article titles, but their full text isn't available. Publish 3–5 complete cornerstone articles, then add the Insights section (homepage section 10) and the `/insights/` hub.
- **Further service pages:** SaaS product enhancement, API and system integration, BI dashboards, pitch and presentation enhancement, and AI agents. Their content is currently covered on the pillar pages. Add them as standalone pages only when each has distinct, useful content.
