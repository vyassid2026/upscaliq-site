# Deployment checklist (Vercel)

**Hosting:** Vercel. Your current upscaliq.com is already on Vercel (DNS at GoDaddy points to Vercel).
**Form delivery:** a Vercel serverless function (`/api/contact/`) that emails each enquiry via [Resend](https://resend.com).

## 1. Log in to Vercel (you)
```bash
npx vercel login
```
Use the same Vercel account that hosts the current upscaliq.com.

## 2. Deploy a preview first (safe; the live site is untouched)
From the `upscaliq-site` folder:
```bash
npx vercel
```
When asked, create a **new project** (e.g. `upscaliq-website`). You get a `*.vercel.app` preview URL to review. Preview URLs are not indexed by Google.

## 3. Turn on form delivery
1. Create a free Resend account **using support@upscaliq.com**. Without verifying a domain, Resend can deliver to the account's own address.
2. In Resend: **API Keys → Create API key** (permission "Sending access").
3. In Vercel: **Project → Settings → Environment Variables**:
   - `RESEND_API_KEY`: the key (Production + Preview)
   - optional `CONTACT_TO`: where enquiries go (default `support@upscaliq.com`)
   - optional `CONTACT_FROM`: after you verify upscaliq.com in Resend (DNS records at GoDaddy), set e.g. `Upscaliq Website <website@upscaliq.com>`
4. Redeploy (`npx vercel`) and send a test enquiry. Check the inbox and spam folder.

Until the key is set, the form shows its error message with email and WhatsApp alternatives. It never shows a fake success.

## 4. Go live on upscaliq.com
Once you have approved the preview:
1. In the **old** Vercel project: **Settings → Domains**, remove `upscaliq.com` and `www.upscaliq.com`.
2. In the **new** project: **Settings → Domains**, add `www.upscaliq.com` (primary) and `upscaliq.com` (redirect to www). DNS is already pointing at Vercel, so no GoDaddy changes are needed.
3. Deploy to production:
   ```bash
   npx vercel --prod
   ```
4. Check: `https://upscaliq.com` → 301 → `https://www.upscaliq.com/`, HTTPS padlock, form test, WhatsApp and call links on a phone.

Rollback: in Vercel → Deployments, "Promote" the previous deployment, or re-add the domains to the old project.

## 5. Google Search Console (critical for ranking)
- [ ] Add a **Domain property** for `upscaliq.com` (verify via the DNS TXT record at GoDaddy).
- [ ] Submit `https://www.upscaliq.com/sitemap-index.xml`.
- [ ] URL Inspection → **Request indexing** for: home, 5 pillar pages, the top service pages and the 3 insights.
- [ ] The old one-page site used `#anchors`, so no redirects are needed. Check the "Pages" report after 1–2 weeks for any 404s from old links.

## 6. Google Analytics 4 (optional)
Set `analytics.ga4Id` in `src/config/site.ts` and redeploy. Events: `book_discovery_click`, `click_to_call`, `whatsapp_click`, `email_click`, `form_submit`. Mark `form_submit` as a key event.

## 7. Bing Webmaster Tools
Import the site from Search Console (one click). Bing also powers several AI answer engines.
