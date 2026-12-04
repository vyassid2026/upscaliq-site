# Release v2 — brief v2 implementation (branch `site-v2`)

## What changed
- **Structure**: 2 divisions, 11 categories, plus SEO/GEO/AEO as a sub-service.
  - Consulting Services: Business Process & Operational, Business Analysis & Product, Software Implementation, Pre-sales & Sales, Industry-Specific Solutions, Marketing Strategy & Growth.
  - Product Development & AI: SaaS & Custom Product, MVP & Prototyping, AI Integration & Product Enhancement, Business Workflow Automation, Website & Digital Product.
- **Redirects** (`vercel.json`, 301, single hop on www):
  - `business-growth-revenue-strategy` → `marketing-growth-consulting`
  - `digital-presence-demand-generation` → `marketing-growth-consulting`
  - `product-technology-solutions` → `saas-custom-product-development`
  - `ai-intelligent-automation` → `ai-integration-product-enhancement`
- **Homepage**:
  - Hero option A: the H1 is "Business consulting that doesn't stop at the slide deck." It has a founder trust line and the CTAs Book a discovery call / See our work.
  - New sections: a two-division panel, a 10-day programme offer card, the 3 latest insights, and updated facts (2 divisions / 11 categories).
- **Service pages**:
  - Division in the breadcrumb and eyebrow.
  - New "How we agree scope" section (what we need from you / not included).
  - The 10-day offer is anchored at `#10-day-programme`.
- **Navigation**:
  - Header menu and footer are grouped by division. "About" is now "Why Upscaliq"; "Our Work" is now "Case Studies".
  - `/sitemap/` and `llms.txt` were rewritten to match.
- **Brochure journey**: built but hidden until the PDF exists.
  - `/api/brochure/` uses Turnstile, a honeypot, a rate limit, a link plus an attachment if the PDF is ≤2 MB, an internal notification, and an unticked opt-in.
  - `BrochureForm` fires the events brochure_download, brochure_email_submit, brochure_email_success and brochure_email_error.
  - The privacy policy was updated to cover it.

## QA run locally
- `npm run build`: passes.
- `npm run check:links`: 37 pages, no broken links, anchors or metadata.
- Playwright at 375 px and 1440 px over 10 key pages: all return 200, with no horizontal overflow and no console errors.

## Not verified here
- **Lighthouse scores**: no Lighthouse run in this container. Run PageSpeed Insights on the preview URL.
- **Redirects on Vercel**: they are in the config only. Test them on the preview, e.g. `/services/ai-intelligent-automation/`.

## Gate
Merge `site-v2` → `main` only after the owner approves the Vercel preview.
