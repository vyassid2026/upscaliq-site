/**
 * POST /api/contact/ — enquiry form handler (Vercel serverless function).
 * - Server-side validation, honeypot spam trap, best-effort rate limiting.
 * - Sends the enquiry by email via Resend (https://resend.com).
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY   required — without it the endpoint answers 503 and the form shows its error message
 *   CONTACT_TO       optional — defaults to support@upscaliq.com
 *   CONTACT_FROM     optional — defaults to "Upscaliq Website <onboarding@resend.dev>"
 *                    (use e.g. "Upscaliq <website@upscaliq.com>" after verifying the domain in Resend)
 * Accepts JSON (from the site's script) or form-encoded posts (no-JS fallback → redirects).
 */
import type { APIRoute } from 'astro';

export const prerender = false;

const hits = new Map<string, number[]>();
const LIMIT = 5; // submissions
const WINDOW = 10 * 60 * 1000; // per 10 minutes per IP (per function instance)

const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const isJson = (request.headers.get('content-type') || '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>) => {
    if (isJson) return new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
    // no-JS fallback
    const to = body.ok ? '/thank-you/' : `/contact/?error=${encodeURIComponent(String(body.error || 'failed'))}#talk`;
    return new Response(null, { status: 303, headers: { location: to } });
  };

  // Same-origin check (blocks cross-site form posts)
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host && new URL(origin).host !== host) return reply(403, { ok: false, error: 'forbidden' });

  // Rate limit
  const ip = clientAddress || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return reply(429, { ok: false, error: 'rate_limited' });
  recent.push(now);
  hits.set(ip, recent);

  let data: Record<string, unknown> = {};
  try {
    data = isJson ? await request.json() : Object.fromEntries((await request.formData()).entries());
  } catch {
    return reply(400, { ok: false, error: 'bad_request' });
  }

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(data.company_website, 200)) return reply(200, { ok: true });

  const name = clean(data.name, 100);
  const cc = clean(data.country_code, 12);
  const phone = clean(data.phone, 20);
  const email = clean(data.email, 150);
  const message = clean(data.message, 3000);
  const page = clean(data.source_page, 200);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = 'Please enter your name.';
  if (!/^\+\d{1,4}( [A-Z]{2})?$/.test(cc)) errors.country_code = 'Please choose a country code.';
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 6 || digits.length > 15 || /[^\d\s()-]/.test(phone)) errors.phone = 'Please enter a valid phone number.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please check the email address.';
  if (message.length < 10) errors.message = 'Please add a short description.';
  if (Object.keys(errors).length) return reply(422, { ok: false, error: 'validation', fields: errors });

  const key = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  if (!key) return reply(503, { ok: false, error: 'not_configured' });

  const to = (import.meta.env.CONTACT_TO ?? process.env.CONTACT_TO) || 'support@upscaliq.com';
  const from = (import.meta.env.CONTACT_FROM ?? process.env.CONTACT_FROM) || 'Upscaliq Website <onboarding@resend.dev>';
  const dial = cc.split(' ')[0];
  const rows = [
    ['Name', name], ['Phone / WhatsApp', `${dial} ${phone}`], ['Email', email || '—'], ['Page', page || '—'],
  ];
  const html = `<h2 style="font-family:sans-serif">New website enquiry</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><strong>${esc(v)}</strong></td></tr>`).join('')}</table>
<p style="font-family:sans-serif;white-space:pre-wrap;border-left:3px solid #a61e34;padding-left:12px">${esc(message)}</p>
<p style="font-family:sans-serif"><a href="https://wa.me/${(dial + digits).replace(/\D/g, '')}">Reply on WhatsApp</a></p>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [to], subject: `New enquiry: ${name}`, html,
        text: `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${message}`,
        ...(email ? { reply_to: email } : {}),
      }),
    });
    if (!res.ok) { console.error('Resend error', res.status, await res.text()); return reply(502, { ok: false, error: 'send_failed' }); }
  } catch (e) {
    console.error('Resend request failed', e);
    return reply(502, { ok: false, error: 'send_failed' });
  }
  return reply(200, { ok: true });
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
