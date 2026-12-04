/**
 * POST /api/brochure/ — "email me the brochure" handler (Vercel serverless function).
 * Inactive until site.brochure.pdf is set: answers 404 while there is no approved brochure.
 * - Same-origin check, honeypot, per-instance rate limit, email validation.
 * - Cloudflare Turnstile verification (server side, secret never reaches the browser).
 * - Sends the visitor the brochure link, plus the PDF as an attachment when it is under 2 MB.
 * - Sends an internal notification to CONTACT_TO (default support@upscaliq.com).
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY        required
 *   TURNSTILE_SECRET_KEY  required
 *   CONTACT_TO / CONTACT_FROM  optional, as for /api/contact/
 */
import type { APIRoute } from 'astro';
import { site } from '../../config/site';

export const prerender = false;

const hits = new Map<string, number[]>();
const LIMIT = 3;
const WINDOW = 10 * 60 * 1000;
const MAX_ATTACH = 2 * 1024 * 1024;

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const env = (k: string) => (import.meta.env[k] ?? process.env[k]) as string | undefined;
const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const pdf = site.brochure.pdf;
  if (!pdf) return json(404, { ok: false, error: 'not_available' });

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host && new URL(origin).host !== host) return json(403, { ok: false, error: 'forbidden' });

  const ip = clientAddress || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return json(429, { ok: false, error: 'rate_limited' });
  recent.push(now);
  hits.set(ip, recent);

  let data: Record<string, unknown> = {};
  try { data = await request.json(); } catch { return json(400, { ok: false, error: 'bad_request' }); }

  if (clean(data.company_website, 200)) return json(200, { ok: true }); // honeypot

  const name = clean(data.name, 100);
  const email = clean(data.email, 150);
  const optIn = data.opt_in === true;
  const page = clean(data.source_page, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json(422, { ok: false, error: 'validation', fields: { email: 'Please enter a valid email address.' } });

  const key = env('RESEND_API_KEY');
  const secret = env('TURNSTILE_SECRET_KEY');
  if (!key || !secret) return json(503, { ok: false, error: 'not_configured' });

  // Turnstile
  try {
    const form = new URLSearchParams({ secret, response: clean(data.turnstile, 2048), remoteip: ip });
    const v = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const r = (await v.json()) as { success?: boolean };
    if (!r.success) return json(400, { ok: false, error: 'captcha' });
  } catch {
    return json(502, { ok: false, error: 'captcha' });
  }

  const base = `https://${request.headers.get('x-forwarded-host') || host || 'www.upscaliq.com'}`;
  const link = new URL(pdf, site.url || base).toString();

  // Attach the PDF only when it is small enough to land in most inboxes.
  let attachments: { filename: string; content: string }[] | undefined;
  try {
    const f = await fetch(new URL(pdf, base));
    if (f.ok) {
      const buf = Buffer.from(await f.arrayBuffer());
      if (buf.byteLength <= MAX_ATTACH) attachments = [{ filename: pdf.split('/').pop() || 'upscaliq-brochure.pdf', content: buf.toString('base64') }];
    }
  } catch { /* link-only email is fine */ }

  const to = env('CONTACT_TO') || 'support@upscaliq.com';
  const from = env('CONTACT_FROM') || 'Upscaliq Website <onboarding@resend.dev>';
  const send = (body: Record<string, unknown>) =>
    fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

  const hello = name ? `Hi ${esc(name)},` : 'Hello,';
  try {
    const res = await send({
      from, to: [email], reply_to: to, subject: 'Your Upscaliq capability brochure',
      html: `<div style="font-family:sans-serif;line-height:1.6"><p>${hello}</p><p>Thanks for your interest in Upscaliq. You can download our capability brochure here:</p><p><a href="${esc(link)}">${esc(link)}</a></p>${attachments ? '<p>We have also attached it to this email.</p>' : ''}<p>If something in it matches a challenge you are working on, just reply to this email.</p><p>— Upscaliq</p></div>`,
      text: `${name ? `Hi ${name},` : 'Hello,'}\n\nThanks for your interest in Upscaliq. Download our capability brochure: ${link}\n\nIf something in it matches a challenge you are working on, just reply to this email.\n\n— Upscaliq`,
      ...(attachments ? { attachments } : {}),
    });
    if (!res.ok) { console.error('Resend error', res.status, await res.text()); return json(502, { ok: false, error: 'send_failed' }); }
  } catch (e) {
    console.error('Resend request failed', e);
    return json(502, { ok: false, error: 'send_failed' });
  }

  // Internal notification: best effort, the visitor already has the brochure.
  send({
    from, to: [to], reply_to: email, subject: `Brochure request: ${name || email}`,
    text: `Name: ${name || '—'}\nEmail: ${email}\nMarketing opt-in: ${optIn ? 'yes' : 'no'}\nPage: ${page || '—'}`,
  }).catch((e) => console.error('Brochure notification failed', e));

  return json(200, { ok: true });
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
