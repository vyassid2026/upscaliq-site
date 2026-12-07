/**
 * Upscaliq motion system (GSAP + ScrollTrigger + Lenis).
 *
 * Opt-in attributes:
 *   data-split            headline: words rise into place (on load if inside .hero, else on scroll)
 *   data-reveal           fade + rise on scroll
 *   data-stagger          children reveal one after another
 *   data-count="11"       number counts up (data-suffix="+")
 *   data-parallax="0.15"  moves at a different speed while scrolling
 *   data-scrub-words      paragraph words light up as you scroll through it
 *   data-grow             media frame expands from an inset card to full width
 *   data-marquee          infinite ticker; speeds up with scroll velocity
 *   data-magnetic         button drifts toward the pointer
 *   data-tilt             card tilts with the pointer
 * Plus auto-reveals for common blocks (cards, section heads, lists, FAQs).
 *
 * Accessibility: the inline head script only adds `.motion` when the user has not asked for
 * reduced motion; without it (or without JS) every element is simply visible.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const motion = root.classList.contains('motion');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
(window as unknown as { __motionReady: boolean }).__motionReady = true;

/** Wrap every word of an element's text in .w > .wi spans, keeping inner markup (em, strong, a). */
export function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return [...el.querySelectorAll<HTMLElement>('.wi')];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  for (const node of nodes) {
    if (node.parentElement?.closest('.visually-hidden, [data-nosplit]')) continue;
    const parts = node.textContent!.split(/(\s+)/);
    if (parts.every((p) => !p.trim())) continue;
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (!part.trim()) { frag.append(part); continue; }
      const w = document.createElement('span'); w.className = 'w';
      const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = part;
      w.append(wi); frag.append(w);
    }
    node.replaceWith(frag);
  }
  el.dataset.splitDone = '1';
  return [...el.querySelectorAll<HTMLElement>('.wi')];
}

if (motion) {
  // ── Smooth scroll ──────────────────────────────────────────────
  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -90 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { lenis: Lenis }).lenis = lenis;

  // ── Split headlines ────────────────────────────────────────────
  document.querySelectorAll<HTMLElement>('.page-hero h1, .section-head h2').forEach((el) => el.setAttribute('data-split', ''));
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const words = splitWords(el);
    const inHero = !!el.closest('.hero, .page-hero');
    gsap.set(el, { opacity: 1 });
    gsap.from(words, {
      yPercent: 115,
      rotate: 4,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.035,
      delay: inHero ? 0.15 : 0,
      scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 85%', once: true },
    });
  });

  // ── Simple reveals ─────────────────────────────────────────────
  const auto = [
    '.section-head > *:not([data-split])', '.card', '.steps li', '.impact li', '.checklist li', '.faq-list details',
    '.why-list li', '.tags li', '.case', '.formats-list li', '.metrics li', '.pillar-row', '.link-list li', '[data-reveal]',
  ].join(',');
  const revealables = [...document.querySelectorAll<HTMLElement>(auto)].filter(
    (el) => !el.closest('[data-noreveal], .hero, .site-header, .stack') && !el.matches('[data-split]'),
  );
  gsap.set(revealables, { opacity: 0, y: 36 });
  ScrollTrigger.batch(revealables, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.07, overwrite: true }),
  });

  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    const kids = [...group.children] as HTMLElement[];
    gsap.set(kids, { opacity: 0, y: 40 });
    ScrollTrigger.create({
      trigger: group, start: 'top 85%', once: true,
      onEnter: () => gsap.to(kids, { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 }),
    });
  });

  // ── Parallax ───────────────────────────────────────────────────
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = parseFloat(el.dataset.parallax || '0.15');
    gsap.fromTo(el, { yPercent: -speed * 50 }, {
      yPercent: speed * 50, ease: 'none',
      scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // ── Words light up while scrolling ─────────────────────────────
  document.querySelectorAll<HTMLElement>('[data-scrub-words]').forEach((el) => {
    const words = splitWords(el);
    gsap.fromTo(words, { opacity: 0.16 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });

  // ── Media frame grows to full width ────────────────────────────
  document.querySelectorAll<HTMLElement>('[data-grow]').forEach((el) => {
    gsap.fromTo(el,
      { clipPath: 'inset(6% 7% 6% 7% round 36px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 15%', scrub: true } });
  });

  // ── Magnetic buttons & tilt cards (pointer devices only) ───────
  if (finePointer) {
    document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.3);
        yTo((e.clientY - r.top - r.height / 2) * 0.4);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });
    document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
      gsap.set(el, { transformPerspective: 900 });
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  // ── Header hides on scroll down, returns on scroll up ──────────
  const header = document.querySelector<HTMLElement>('.site-header');
  if (header) {
    ScrollTrigger.create({
      start: 120,
      onUpdate: (self) => {
        if (document.querySelector('.nav.open')) return;
        header.classList.toggle('is-hidden', self.direction === 1);
      },
    });
  }

  addEventListener('load', () => ScrollTrigger.refresh());
}

// ── Count-up (runs with or without motion; without motion shows the final value) ──
document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
  const end = parseFloat(el.dataset.count || '0');
  const suffix = el.dataset.suffix || '';
  if (!motion) { el.textContent = `${end}${suffix}`; return; }
  const obj = { v: 0 };
  // The real number stays in the page until it scrolls into view, so crawlers and previews never read "0".
  ScrollTrigger.create({
    trigger: el, start: 'top 90%', once: true,
    onEnter: () => gsap.to(obj, { v: end, duration: 1.8, ease: 'expo.out', onUpdate: () => { el.textContent = `${Math.round(obj.v)}${suffix}`; } }),
  });
});

// ── Marquee (runs without motion too, but paused for reduced-motion users) ──
document.querySelectorAll<HTMLElement>('[data-marquee]').forEach((el) => {
  const track = el.querySelector<HTMLElement>('.marquee-track');
  if (!track || !motion) return;
  track.innerHTML += track.innerHTML; // duplicate for seamless loop
  const half = [...track.children].slice(track.children.length / 2);
  half.forEach((c) => c.setAttribute('aria-hidden', 'true'));
  const tween = gsap.to(track, { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = Math.min(Math.abs(self.getVelocity()) / 400, 4);
      gsap.to(tween, { timeScale: (self.direction === 1 ? 1 : -1) * (1 + v), duration: 0.3, overwrite: true });
    },
  });
});

export { gsap, ScrollTrigger };
