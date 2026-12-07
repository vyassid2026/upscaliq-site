/** Product-style mockups for the challenge cards: each shows what the client ends up with.
 *  Inner markup of a 560×280 SVG. Phones crop the sides, so anything important sits between x=70 and x=490.
 *  Labels are illustrative; no results or client data. */
const INK = '#2a1026', CRIMSON = '#98174f', AMBER = '#c6df86', LILAC = '#c2d39d', TINT = '#e9f0da', PAPER = '#fffdf9', DEEP = '#4a2f45', GREY = '#5c4757', RULE = '#dde6cc', GREEN = '#3f6b45';

const t = (x: number, y: number, s: string, o: { size?: number; w?: number; c?: string; a?: string; d?: boolean } = {}) =>
  `<text x="${x}" y="${y}" font-family="${o.d ? 'var(--display)' : 'var(--sans)'}" font-size="${o.size ?? 13}" font-weight="${o.w ?? 600}" fill="${o.c ?? INK}" text-anchor="${o.a ?? 'start'}"${o.d ? ' letter-spacing="-0.03em"' : ''}>${s}</text>`;
const box = (x: number, y: number, w: number, h: number, r: number, f: string, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
// white panel with a soft layered shadow
const panel = (x: number, y: number, w: number, h: number, r = 16, f = PAPER) =>
  box(x - 3, y + 12, w + 6, h, r + 4, INK, 'opacity=".06"') + box(x, y + 7, w, h, r + 2, INK, 'opacity=".1"') + box(x, y, w, h, r, f);
const chip = (x: number, y: number, w: number, s: string, bg: string, c: string) => box(x, y, w, 22, 11, bg) + t(x + w / 2, y + 15, s, { size: 11, w: 700, c, a: 'middle' });
const tick = (x: number, y: number, r = 11, c = GREEN) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * 0.42} ${y + r * 0.05}l${r * 0.3} ${r * 0.32} ${r * 0.55} -${r * 0.65}" fill="none" stroke="${PAPER}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
const bg = (fill: string) => `<rect width="560" height="280" fill="${fill}"/>`;
const toast = (x: number, y: number, w: number, a: string, b: string) => panel(x, y, w, 56, 14) + tick(x + 28, y + 28, 13) + t(x + 52, y + 25, a, { w: 700 }) + t(x + 52, y + 42, b, { size: 12, w: 500, c: GREY });

// 1. A website with an enquiry arriving
const website = bg('#c0d497') + panel(80, 36, 376, 206)
  + `<circle cx="100" cy="55" r="4" fill="${CRIMSON}"/><circle cx="114" cy="55" r="4" fill="${AMBER}"/><circle cx="128" cy="55" r="4" fill="${DEEP}"/>` + box(150, 46, 220, 18, 9, TINT) + t(260, 59, 'yourbusiness.com', { size: 11, w: 500, c: GREY, a: 'middle' })
  + `<path d="M80 74h376" stroke="${RULE}"/>`
  + t(104, 114, 'Clear about what', { size: 21, d: true }) + t(104, 138, 'you do.', { size: 21, d: true, c: CRIMSON })
  + box(104, 154, 130, 6, 3, RULE) + box(104, 167, 104, 6, 3, RULE) + box(104, 190, 108, 32, 16, CRIMSON) + t(158, 211, 'Get a quote', { c: PAPER, a: 'middle' })
  + `<clipPath id="cs1c"><rect x="284" y="92" width="152" height="132" rx="14"/></clipPath><g clip-path="url(#cs1c)"><rect x="284" y="92" width="152" height="132" fill="${LILAC}"/><circle cx="396" cy="128" r="18" fill="${AMBER}"/><path d="M270 240l58 -82 40 46 26 -30 60 66z" fill="${DEEP}"/><path d="M270 240l40 -44 34 44z" fill="${INK}" opacity=".35"/></g>`
  + toast(290, 200, 184, 'New enquiry', 'From your website');

// 2. An agreed MVP scope beside the prototype
const row = (y: number, s: string, must: boolean) => (must ? tick(132, y, 9) : `<circle cx="132" cy="${y}" r="8" fill="none" stroke="#b3bda0" stroke-width="2"/>`) + t(152, y + 5, s, { size: 14, c: must ? INK : GREY }) + chip(270, y - 11, 58, must ? 'Build now' : 'Later', must ? '#dff1e7' : TINT, must ? GREEN : DEEP);
const product = bg('#c6df86') + panel(104, 40, 244, 200) + t(124, 72, 'First version', { size: 19, d: true }) + `<path d="M124 88h204" stroke="${RULE}"/>` + row(112, 'Customer login', true) + row(146, 'Online booking', true) + row(180, 'Reports', false) + row(214, 'Mobile app', false)
  + panel(370, 30, 112, 222, 22, INK) + box(377, 37, 98, 208, 16, PAPER) + box(410, 43, 32, 6, 3, INK) + t(388, 72, 'Book a slot', { size: 14, d: true })
  + [0, 1, 2, 3, 4, 5].map((i) => box(388 + (i % 3) * 27, 84 + Math.floor(i / 3) * 30, 22, 24, 6, i === 4 ? CRIMSON : TINT)).join('') + box(388, 152, 76, 6, 3, RULE) + box(388, 165, 54, 6, 3, RULE) + box(388, 205, 76, 28, 14, CRIMSON) + t(426, 223, 'Confirm', { size: 12, c: PAPER, a: 'middle' });

// 3. A mapped process with owners
const node = (x: number, s: string, who: string, f: string, c: string) => box(x, 98, 92, 50, 12, f) + t(x + 46, 120, s, { size: 14, c, a: 'middle', w: 700 }) + t(x + 46, 137, who, { size: 11, w: 500, c, a: 'middle' });
const process = bg('#b4c892') + panel(92, 34, 376, 212) + t(114, 68, 'Order approval', { size: 19, d: true }) + chip(376, 52, 72, 'Agreed', '#dff1e7', GREEN)
  + `<path d="M206 123h28M326 123h28" stroke="${INK}" stroke-width="2"/><path d="M227 118l6 5 -6 5M347 118l6 5 -6 5" fill="none" stroke="${INK}" stroke-width="2"/>`
  + node(114, 'Request', 'Sales', TINT, INK) + node(234, 'Check', 'Finance', TINT, INK) + node(354, 'Approve', 'Manager', CRIMSON, PAPER)
  + `<path d="M114 168h334" stroke="${RULE}"/>` + tick(124, 193, 9) + t(142, 198, 'Steps written down') + tick(294, 193, 9) + t(312, 198, 'Team trained') + tick(124, 222, 9) + t(142, 227, 'System tested') + tick(294, 222, 9) + t(312, 227, 'One owner per step');

// 4. An AI workflow with a person approving
const spark = (x: number, y: number, r: number, f: string) => `<path d="M${x} ${y - r}l${r * 0.28} ${r * 0.72} ${r * 0.72} ${r * 0.28} -${r * 0.72} ${r * 0.28} -${r * 0.28} ${r * 0.72} -${r * 0.28} -${r * 0.72} -${r * 0.72} -${r * 0.28} ${r * 0.72} -${r * 0.28}z" fill="${f}"/>`;
const ai = bg('#4a2f45') + `<path d="M140 90v110" stroke="#fff" stroke-width="2" stroke-dasharray="3 6" opacity=".7"/>`
  + panel(112, 26, 336, 62) + box(126, 40, 34, 34, 10, TINT) + `<path d="M135 50h16v14h-16zM135 51l8 7 8 -7" fill="none" stroke="${DEEP}" stroke-width="2" stroke-linejoin="round"/>` + t(176, 54, 'Customer email arrives', { size: 15 }) + t(176, 73, 'Starts the workflow', { size: 12, w: 500, c: GREY })
  + panel(112, 108, 336, 62) + box(126, 122, 34, 34, 10, INK) + spark(143, 139, 11, AMBER) + t(176, 136, 'AI drafts the reply', { size: 15 }) + t(176, 155, 'Using your own documents', { size: 12, w: 500, c: GREY })
  + panel(112, 190, 336, 62) + tick(143, 221, 17, CRIMSON) + t(176, 218, 'You approve it', { size: 15 }) + t(176, 237, 'Nothing sent without you', { size: 12, w: 500, c: GREY }) + box(352, 206, 80, 30, 15, CRIMSON) + t(392, 226, 'Approve', { c: PAPER, a: 'middle' });

// 5. A buyer-focused pitch deck
const pitch = bg('#98174f') + `<g transform="rotate(6 300 130)" opacity=".45">${box(130, 40, 310, 186, 14, PAPER)}</g><g transform="rotate(-3 270 140)" opacity=".75">${box(116, 44, 310, 186, 14, TINT)}</g>`
  + panel(108, 40, 320, 188, 14) + t(132, 74, 'WHY CHANGE NOW', { size: 11, w: 700, c: CRIMSON }) + t(132, 104, 'The cost of', { size: 23, d: true }) + t(132, 130, 'doing nothing', { size: 23, d: true }) + box(132, 150, 110, 6, 3, RULE) + box(132, 163, 86, 6, 3, RULE) + box(132, 176, 98, 6, 3, RULE)
  + `<path d="M286 192h118" stroke="${RULE}" stroke-width="2"/>` + box(292, 158, 20, 34, 4, LILAC) + box(319, 138, 20, 54, 4, LILAC) + box(346, 112, 20, 80, 4, AMBER) + box(373, 78, 20, 114, 4, CRIMSON)
  + toast(286, 204, 180, 'Ready to present', 'With talk track');

// 6. Found in search
const leads = bg('#d3e0b8') + panel(96, 28, 368, 46, 23) + `<circle cx="122" cy="50" r="7" fill="none" stroke="${CRIMSON}" stroke-width="2.6"/><path d="M127 55l6 6" stroke="${CRIMSON}" stroke-width="2.6" stroke-linecap="round"/>` + t(146, 56, 'the service you offer, near me', { size: 15, w: 500 })
  + panel(96, 92, 368, 84) + box(96, 92, 5, 84, 2.5, CRIMSON) + box(116, 112, 44, 44, 12, CRIMSON) + `<path d="M138 120c-7 0 -12 5 -12 11 0 8 12 17 12 17s12 -9 12 -17c0 -6 -5 -11 -12 -11z" fill="${PAPER}"/><circle cx="138" cy="131" r="4" fill="${CRIMSON}"/>` + t(176, 126, 'Your business', { size: 19, d: true }) + t(176, 147, 'yourbusiness.com', { size: 12, w: 500, c: GREY }) + box(366, 118, 80, 30, 15, INK) + t(406, 138, 'Contact', { c: PAPER, a: 'middle' })
  + `<g opacity=".6">${box(96, 194, 368, 58, 16, PAPER)}${box(116, 208, 30, 30, 9, RULE)}${box(160, 211, 110, 8, 4, '#d8d0d5')}${box(160, 228, 76, 6, 3, RULE)}</g>` + toast(296, 198, 172, 'New lead', 'Just now');

export const scenes = { website, product, process, ai, pitch, leads };
