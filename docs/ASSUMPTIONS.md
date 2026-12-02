# Assumptions and decisions for owner approval

1. **Stack and hosting.** Astro static site on Vercel (where upscaliq.com already lives), with one serverless function for the enquiry form, emailing via Resend. Reason: fast, crawlable HTML; no secrets in the browser; server-side validation.
2. **Brand (v2, approved direction: animation inspired by serious.business).** A five-colour palette taken from the mascots: Ink `#15121A`, Ivory `#F6F1E8`, Qai Crimson `#A61E34`, Scalai Amber `#F4A93C` and Lilac `#C8C0F4`. Type: Bricolage Grotesque for headlines, Instrument Serif italic for accent words, DM Sans for body text. Motion uses GSAP + ScrollTrigger and Lenis smooth scrolling (about 45 KB gzipped). The layout and animation are original to Upscaliq; no assets, copy or layouts from serious.business are reused.
3. **Positioning.** The brief's new positioning replaces the current site's "AI · Marketing · Technology" message. The "10 days to transform" claim is no longer a headline promise, in line with the brief's guardrails. It appears only inside the case study where it actually happened.
4. **Headline statistics** from the current site (70% time saved, 50% cost reduction, 15+ AI tools) are not used as site-wide claims. The time-saving figures appear only in the SaaS case study, with attribution.
5. **Problem-selector links.** Two cards point to more specific pages than the brief listed: "Build or Improve a Product?" goes to MVP & Product Development, and "Need Better Sales Presentations?" goes to Sales Enablement & Presales. These pages exist and match the intent more closely.
6. **Website development** is listed under Product & Technology, per the brief's taxonomy, and cross-linked from Digital Presence.
7. **Launch scope:** 5 pillar pages, 7 priority service pages, 4 industry pages, 6 case studies, About, Contact, Privacy, Terms, HTML sitemap and 404 (33 pages). The Insights hub is held back until real articles exist.
8. **Booking.** With no calendar URL supplied, "Book a Discovery Call" opens the contact form, and the form copy says a reply comes within one business day.
9. **Canonical host** is `https://www.upscaliq.com` with trailing slashes, and the apex domain redirects to it.
10. **Structured data:** Organization, WebSite, BreadcrumbList, Service, FAQPage (only visible FAQs), AboutPage and ContactPage. There is no LocalBusiness (no published address) and no review or rating markup.
11. **Pronoun.** The founder bio refers to the founder as "he", matching the current site's "Mr. Siddharth Vyas". Change it if needed.
