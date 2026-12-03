# Deployment (live since 3 December 2026)

## How it works
- **Code:** GitHub repository `vyassid2026/upscaliq-site`
  - `main` is the **live site**. Every push to `main` automatically rebuilds and publishes www.upscaliq.com (in about 30 seconds).
  - Any other branch gets an automatic **preview** link, so you can check changes before merging them into `main`.
  - `legacy-site` is a backup of the old one-page site.
- **Hosting:** Vercel project **`project-7wsy6`** serves `www.upscaliq.com`. `upscaliq.com` permanently redirects (308) to www. DNS is at GoDaddy and points to Vercel.
- **Build settings** are pinned in `vercel.json` (framework Astro, `npm run build`).
- The older Vercel project **`upscaliq-site`** is connected to the same repository and also builds each push (on `upscaliq-site.vercel.app`). It doesn't affect the live domain.

## Making a change
```bash
git pull
# edit files, then:
npm run build && npm run check:links
git add -A && git commit -m "Describe the change"
git push            # → live on www.upscaliq.com in about 30 seconds
```
To review first: `git switch -c my-change`, push the branch, open the preview link Vercel posts on the commit, then merge into `main`.

## Rollback
- **Fastest:** Vercel → project-7wsy6 → Deployments → pick the previous deployment → **Promote to Production**.
- **Restore the old site completely:** `git push --force-with-lease origin legacy-site:main`.

## Contact form: still to do
The form sends email through Resend. Until the key is set, visitors see "couldn't send — please email or WhatsApp us".
1. Create a free account at resend.com **with support@upscaliq.com**, then **API Keys → Create** ("Sending access").
2. Vercel → **project-7wsy6 → Settings → Environment Variables**: add `RESEND_API_KEY` (Production + Preview).
   Optional: `CONTACT_TO` (default support@upscaliq.com), and `CONTACT_FROM` once upscaliq.com is verified in Resend.
3. Redeploy: Vercel → Deployments → ⋯ → Redeploy (or push any commit). Send a test enquiry and check the inbox and spam folder.

## Google Search Console (do this now)
- [ ] Add a **Domain property** for `upscaliq.com` (DNS TXT record at GoDaddy).
- [ ] Submit `https://www.upscaliq.com/sitemap-index.xml`.
- [ ] URL Inspection → **Request indexing** for the home page, the 5 pillar pages, top service pages and the 3 insights.
- [ ] Bing Webmaster Tools: import from Search Console.

## Google Analytics 4 (optional)
Set `analytics.ga4Id` in `src/config/site.ts` and push.

## Unused, safe to delete when you're ready
- Vercel project `upscaliq-website` (a test project created during setup).
- GitHub repository `sid20vyas-lgtm/upscaliq-website` (private, an early copy).
