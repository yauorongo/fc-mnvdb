// Gabarit commun des sous-pages : <head>, styles, pied de page et composants réutilisables.
// Le style reprend celui de encadrement.html (bannière, sommaire, cartes, appel à l'action).
import { MENU, navHTML, rel, NAV_CSS, NAV_JS } from './menu.mjs';

export const ARROW = '<svg class="go w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DOWN = '<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CREST_PATH = 'M22 1L42 9v16c0 12-8.5 18.5-20 22C10.5 43.5 2 37 2 25V9L22 1z';
const SHADOW_PHOTO = 'shadow-[0_40px_70px_-44px_rgba(179,35,48,.6),0_18px_30px_-22px_rgba(21,21,26,.45)]';
const delay = i => i ? ` style="transition-delay:${(i * .08).toFixed(2)}s"` : '';
const num = i => String(i + 1).padStart(2, '0');

/* ---------- Styles ---------- */
const BASE_CSS = `  :root{ --blood:#E63946; --ember:#FF4D5A; --gold:#F4A261; --rust:#B32330; }
  html{ scroll-behavior:smooth; }
  body{ background:#FFFFFF; color:#15151A; font-family:'Manrope',sans-serif; line-height:1.7; overflow-x:hidden; }
  ::selection{ background:var(--blood); color:#fff; }
  .display{ font-family:'Anton',sans-serif; letter-spacing:.01em; text-transform:uppercase; line-height:.95; }
  .tighthead{ letter-spacing:-0.02em; }
  .eyebrow{ font-family:'Archivo',sans-serif; font-weight:700; letter-spacing:.22em; text-transform:uppercase; line-height:1.4; }
  .chip{ font-family:'Archivo',sans-serif; font-weight:700; letter-spacing:.1em; text-transform:uppercase; font-size:.62rem; line-height:1.4; }

  .btn{ position:relative; display:inline-flex; align-items:center; justify-content:center; gap:.55rem; font-weight:700; letter-spacing:.02em; line-height:1.2;
        transition:transform .3s cubic-bezier(.2,.8,.2,1), opacity .2s ease; }
  .btn:active{ transform:translateY(1px) scale(.985); }
  .btn-primary{ background:var(--blood); color:#fff; box-shadow:0 10px 30px -8px rgba(230,57,70,.55), 0 2px 6px -2px rgba(179,35,48,.35); }
  .btn-primary:hover{ background:var(--ember); transform:translateY(-2px); }
  .btn-primary:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px var(--ember); }
  .btn-ghost{ color:#15151A; box-shadow:inset 0 0 0 1px rgba(21,21,26,.18); }
  .btn-ghost:hover{ background:rgba(21,21,26,.05); transform:translateY(-2px); }
  .btn-ghost:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(21,21,26,.5); }
  .btn-white{ background:#fff; color:#15151A; box-shadow:0 14px 30px -14px rgba(21,21,26,.6), 0 3px 8px -4px rgba(21,21,26,.35); }
  .btn-white:hover{ transform:translateY(-2px); }
  .btn-white:focus-visible{ outline:none; box-shadow:0 0 0 3px var(--blood), 0 0 0 5px #fff; }
  .btn-outline-white{ color:#fff; box-shadow:inset 0 0 0 1px rgba(255,255,255,.55); }
  .btn-outline-white:hover{ background:rgba(255,255,255,.14); transform:translateY(-2px); }
  .btn-outline-white:focus-visible{ outline:none; box-shadow:0 0 0 3px var(--blood), 0 0 0 5px #fff; }

  .text-link{ display:inline-flex; align-items:center; gap:.4rem; font-weight:700; color:var(--blood); }
  .text-link svg{ transition:transform .3s cubic-bezier(.2,.8,.2,1); }
  .text-link:hover svg{ transform:translateX(4px); }
  .text-link:hover{ color:var(--rust); }
  .text-link:active{ opacity:.7; }
  .text-link:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); border-radius:4px; }
  .on-dark .text-link{ color:#fff; }
  .on-dark .text-link:hover{ color:var(--gold); }
  .on-dark .text-link:focus-visible{ box-shadow:0 0 0 3px #15151A, 0 0 0 5px #fff; }

  .grain::after{ content:""; position:absolute; inset:0; pointer-events:none; opacity:.07; mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
  .glow{ position:absolute; border-radius:9999px; filter:blur(90px); opacity:.5; pointer-events:none; }

  /* Bannière */
  .banner{ background:
      radial-gradient(60rem 30rem at 85% -10%, rgba(230,57,70,.16), transparent 60%),
      radial-gradient(40rem 26rem at -10% 110%, rgba(244,162,97,.16), transparent 60%),
      #F6F3EE; }
  .banner-word{ color:transparent; -webkit-text-stroke:1.4px rgba(21,21,26,.08); }
  .banner-frame{ clip-path:polygon(9% 0, 100% 0, 100% 100%, 0 100%, 0 12%); }
  .rise{ opacity:0; transform:translateY(22px); animation:rise .9s cubic-bezier(.16,1,.3,1) forwards; animation-delay:var(--d,0s); }
  @keyframes rise{ to{ opacity:1; transform:none; } }

  /* Photos (emplacements + repli écusson) */
  .img-treat{ filter:grayscale(.35) contrast(1.05); }
  .img-red{ position:absolute; inset:0; background:var(--blood); mix-blend-mode:multiply; opacity:.16; pointer-events:none; }
  .img-mask{ position:absolute; inset:0; background:linear-gradient(to top, rgba(9,9,11,.82), rgba(9,9,11,.12) 55%, transparent); pointer-events:none; }
  .crest-fallback{ position:absolute; inset:0; display:grid; place-items:center; overflow:hidden; pointer-events:none; }
  .crest-fallback svg{ width:58%; height:58%; opacity:.16; }

  /* Sommaire */
  .toc{ scrollbar-width:none; } .toc::-webkit-scrollbar{ display:none; }
  .toc a{ font-family:'Archivo',sans-serif; font-weight:700; letter-spacing:.08em; text-transform:uppercase; font-size:.7rem; white-space:nowrap;
    padding:.55rem 1rem; border-radius:999px; color:#6E6C72; box-shadow:inset 0 0 0 1px #E7E3DC; transition:transform .25s cubic-bezier(.2,.8,.2,1); }
  .toc a:hover{ color:#15151A; background:#F6F3EE; transform:translateY(-1px); }
  .toc a:active{ transform:translateY(1px); }
  .toc a:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); }
  .toc a.on{ background:#15151A; color:#fff; box-shadow:none; }

  /* Cartes (base → élevé → flottant) */
  .lead-card{ position:relative; background:#fff; border:1px solid #E7E3DC; border-radius:1.25rem; overflow:hidden; display:flex; flex-direction:column;
    box-shadow:0 1px 2px rgba(21,21,26,.04), 0 14px 30px -24px rgba(21,21,26,.3);
    transition:transform .45s cubic-bezier(.2,.8,.2,1); }
  .lead-card::after{ content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0;
    box-shadow:0 34px 60px -30px rgba(179,35,48,.5), 0 14px 26px -18px rgba(21,21,26,.3); transition:opacity .45s ease; }
  .lead-card:hover{ transform:translateY(-6px); }
  .lead-card:hover::after{ opacity:1; }
  .lead-card .portrait img{ transition:transform .8s cubic-bezier(.2,.8,.2,1); }
  .lead-card:hover .portrait img{ transform:scale(1.05); }
  .std{ position:relative; background:#fff; border:1px solid #E7E3DC; border-radius:1rem; padding:1.5rem;
    box-shadow:0 1px 2px rgba(21,21,26,.04), 0 12px 26px -22px rgba(21,21,26,.28); }
  .pole{ display:grid; grid-template-columns:auto 1fr; gap:1.25rem; align-items:start; padding:1.4rem 0; border-top:1px solid #E7E3DC; }
  .pole:last-of-type{ border-bottom:1px solid #E7E3DC; }
  .cta{ background:
      radial-gradient(40rem 22rem at 100% 0%, rgba(255,122,107,.55), transparent 60%),
      radial-gradient(34rem 22rem at 0% 100%, rgba(120,18,28,.7), transparent 60%),
      linear-gradient(120deg, #B32330, #E63946); }

  /* Cartes-liens */
  .linkcard{ position:relative; display:flex; flex-direction:column; gap:.45rem; background:#fff; border:1px solid #E7E3DC; border-radius:1rem; padding:1.4rem 1.5rem;
    box-shadow:0 1px 2px rgba(21,21,26,.04), 0 12px 26px -22px rgba(21,21,26,.28); }
  .linkcard.reveal{ transition:opacity .8s ease, transform .45s cubic-bezier(.2,.8,.2,1); }
  .linkcard::before{ content:""; position:absolute; left:1.5rem; right:1.5rem; top:-1px; height:2px; background:var(--blood); transform:scaleX(0); transform-origin:left;
    transition:transform .4s cubic-bezier(.2,.8,.2,1); }
  .linkcard::after{ content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none; opacity:0;
    box-shadow:0 30px 50px -30px rgba(179,35,48,.5), 0 12px 22px -16px rgba(21,21,26,.28); transition:opacity .4s ease; }
  .linkcard.in:hover{ transform:translateY(-4px); }
  .linkcard:hover::before, .linkcard:focus-visible::before{ transform:scaleX(1); }
  .linkcard:hover::after{ opacity:1; }
  .linkcard.in:active{ transform:translateY(0) scale(.99); }
  .linkcard:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); }
  .linkcard .go{ color:var(--blood); transition:transform .3s cubic-bezier(.2,.8,.2,1); }
  .linkcard:hover .go{ transform:translateX(4px); }

  /* Encadré, tableau, questions fréquentes */
  .callout{ position:relative; background:#FFFFFF; border:1px solid #E7E3DC; border-left:3px solid var(--blood); border-radius:.35rem 1rem 1rem .35rem; padding:1.15rem 1.35rem;
    box-shadow:0 12px 26px -22px rgba(21,21,26,.28); }
  .tbl{ width:100%; min-width:560px; background:#fff; font-size:.875rem; border-collapse:collapse; }
  .tbl th{ font-family:'Archivo',sans-serif; font-weight:700; letter-spacing:.18em; text-transform:uppercase; font-size:.62rem; color:#6E6C72; text-align:left; padding:1rem 1.1rem; background:#F6F3EE; }
  .tbl td{ padding:1rem 1.1rem; border-top:1px solid #E7E3DC; color:#6E6C72; font-weight:600; vertical-align:top; }
  .tbl td:first-child{ color:#15151A; font-weight:800; }
  .tbl th, .tbl td:not(:last-child){ white-space:nowrap; }
  .tbl .amount{ text-align:right; color:#15151A; font-weight:800; white-space:nowrap; }
  .faq details{ border-top:1px solid #E7E3DC; }
  .faq details:last-child{ border-bottom:1px solid #E7E3DC; }
  .faq summary{ list-style:none; cursor:pointer; display:flex; align-items:center; justify-content:space-between; gap:1rem; padding:1.15rem .25rem; font-weight:800; color:#15151A; border-radius:.4rem; }
  .faq summary::-webkit-details-marker{ display:none; }
  .faq summary svg{ color:var(--blood); transition:transform .3s cubic-bezier(.2,.8,.2,1); }
  .faq details[open] summary svg{ transform:rotate(45deg); }
  .faq summary:hover{ color:var(--blood); }
  .faq summary:active{ opacity:.7; }
  .faq summary:focus-visible{ outline:none; box-shadow:0 0 0 2px rgba(230,57,70,.6); }
  .faq .answer{ padding:0 .25rem 1.25rem; color:#6E6C72; font-size:.9rem; max-width:44rem; }
  .foot-link{ transition:opacity .2s ease; }
  .foot-link:hover{ color:var(--blood); }
  .foot-link:active{ opacity:.7; }
  .foot-link:focus-visible{ outline:none; box-shadow:0 0 0 2px rgba(230,57,70,.6); border-radius:3px; }

  .reveal{ opacity:0; transform:translateY(26px); transition:opacity .8s ease, transform .8s cubic-bezier(.2,.8,.2,1); }
  .reveal.in{ opacity:1; transform:none; }
  @media (prefers-reduced-motion: reduce){
    html{ scroll-behavior:auto; }
    .reveal, .rise{ opacity:1; transform:none; animation:none; transition:none; }
    .lead-card, .lead-card .portrait img, .linkcard, .btn, .text-link svg{ transition:none; }
  }
`;

/** Styles du pied de page partagé, pour les pages écrites à la main qui le reprennent. */
export const FOOT_CSS = BASE_CSS.split('\n').filter(l => l.includes('.foot-link')).join('\n') + '\n';

const PAGE_JS = `document.getElementById('year').textContent = new Date().getFullYear();

${NAV_JS}

/* Compteurs animés ([data-count]) */
(function(){
  const els = [...document.querySelectorAll('[data-count]')]; if (!els.length) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const run = n => { const end = +n.dataset.count, dec = +(n.dataset.dec || 0); if (reduce || !('requestAnimationFrame' in window)) { n.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1200; (function tick(now){ const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); n.textContent = (end * e).toFixed(dec); if (k < 1) requestAnimationFrame(tick); })(t0); };
  if (!('IntersectionObserver' in window)) { els.forEach(run); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: .3 });
  els.forEach(e => io.observe(e));
})();

/* Apparition au défilement */
(function(){
  const els = document.querySelectorAll('[data-rv]');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  els.forEach(e => io.observe(e));
})();

/* Sommaire : met en avant la section à l'écran */
(function(){
  const links = [...document.querySelectorAll('.toc a')];
  if (!links.length || !('IntersectionObserver' in window)) return;
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.remove('on'));
    const a = map.get(e.target.id); a.classList.add('on');
    const bar = a.parentElement;
    bar.scrollTo({ left: a.offsetLeft - bar.offsetLeft - 20, behavior: 'smooth' });
  }), { rootMargin: '-45% 0px -50% 0px' });
  map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
})();`;

/* ---------- Composants ---------- */

/** Photo avec repli écusson + voile rouge + dégradé. Remplacer l'image = déposer un fichier du même nom dans brand_assets/. */
export const pic = (file, alt, { eager = false, cls = '' } = {}) =>
  `<div class="crest-fallback"><svg viewBox="0 0 44 48" fill="none" stroke="white" stroke-width="1.4" aria-hidden="true"><path d="${CREST_PATH}"/></svg></div>
        <img ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" src="brand_assets/${file}" alt="${alt}" class="absolute inset-0 w-full h-full object-cover img-treat ${cls}" onerror="this.style.opacity=0" />
        <div class="img-red"></div><div class="img-mask"></div>`;

export const btn = ([label, href, kind = 'primary'], size = 'px-7 py-4') =>
  `<a href="${href}" class="btn btn-${kind} ${size} rounded-full text-sm">${label}${href.startsWith('#') ? DOWN : ARROW}</a>`;

export const textLink = (label, href, cls = 'text-sm') => `<a href="${href}" class="text-link ${cls}">${label}${ARROW}</a>`;

/** Bannière de page : fil d'Ariane, titre, accroche, boutons, photo encadrée. */
export function banner({ crumbs = [], here, eyebrow, title, small = false, lead, ctas = [], image, alt, word, caption = ['Saison 2026/27', ''] }) {
  const size = small ? 'text-[11.5vw] sm:text-6xl lg:text-[4.3rem] xl:text-[5.2rem]' : 'text-[15vw] sm:text-7xl lg:text-[5.6rem] xl:text-[6.4rem]';
  const trail = [['Accueil', 'index.html'], ...crumbs].map(([l, h]) => `<a href="${h}" class="nav-link">${l}</a><span aria-hidden="true">/</span>`).join('\n        ');
  return `<!-- ================= BANNIÈRE ================= -->
<section class="banner grain relative pt-32 sm:pt-40 pb-16 sm:pb-24 overflow-hidden">
  <p class="banner-word display absolute -bottom-[7vw] -right-2 text-[22vw] leading-none select-none pointer-events-none" aria-hidden="true">${word}</p>
  <div class="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1.05fr_.95fr] gap-12 lg:gap-16 items-center">
    <div>
      <nav class="rise chip text-ash mb-6 flex flex-wrap items-center gap-2" aria-label="Fil d'Ariane">
        ${trail}
        <span class="text-bone">${here}</span>
      </nav>
      <p class="rise eyebrow text-blood text-xs mb-5" style="--d:.08s"><span class="inline-block w-8 h-px bg-blood align-middle mr-3"></span>${eyebrow}</p>
      <h1 class="rise display tighthead text-bone ${size}" style="--d:.16s">${title}</h1>
      <p class="rise mt-7 max-w-lg text-ash text-base sm:text-lg" style="--d:.28s">${lead}</p>
      <div class="rise mt-8 flex flex-wrap items-center gap-4" style="--d:.4s">
        ${ctas.map((c, i) => btn([c[0], c[1], i ? 'ghost' : 'primary'])).join('\n        ')}
      </div>
    </div>

    <div class="rise relative pr-3 pb-3 sm:pr-5 sm:pb-5" style="--d:.3s">
      <div class="absolute right-0 bottom-0 left-3 top-3 sm:left-5 sm:top-5 banner-frame bg-blood" aria-hidden="true"></div>
      <div class="relative banner-frame aspect-[4/3] bg-gradient-to-br from-[#2A0E12] via-rust to-[#15151A] shadow-[0_40px_70px_-40px_rgba(179,35,48,.7),0_18px_30px_-20px_rgba(21,21,26,.5)]">
        ${pic(image, alt, { eager: true })}
        <div class="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
          <p class="display text-2xl sm:text-3xl">${caption[0]}</p>
          <p class="chip text-white/80 text-right">${caption[1]}</p>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/** Sommaire collant : [[libellé, ancre], …] */
export const toc = items => `
<!-- ================= SOMMAIRE ================= -->
<div class="sticky top-20 z-30 bg-ink/90 backdrop-blur-xl border-b border-line">
  <nav class="toc max-w-7xl mx-auto px-5 sm:px-8 flex items-center gap-2 overflow-x-auto py-3" aria-label="Sommaire de la page">
    ${items.map(([l, id]) => `<a href="#${id}">${l}</a>`).join('\n    ')}
  </nav>
</div>`;

/** Section : alt = fond blanc cassé. */
export const section = (id, inner, { alt = false, glow = '' } = {}) => `
<section${id ? ` id="${id}"` : ''} class="relative py-20 sm:py-28 ${alt ? 'bg-coal border-y border-line ' : ''}overflow-hidden">
  ${glow ? `<div class="glow w-[26rem] h-[26rem] ${glow}"></div>` : ''}
  <div class="relative max-w-7xl mx-auto px-5 sm:px-8">
${inner}
  </div>
</section>`;

/** En-tête de section sur une ligne (titre à gauche, texte à droite). */
export const head = (eyebrow, title, lead = '') => `    <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
      <div class="reveal" data-rv>
        <p class="eyebrow text-blood text-xs mb-4">${eyebrow}</p>
        <h2 class="display tighthead text-4xl sm:text-6xl text-bone">${title}</h2>
      </div>
      ${lead ? `<p class="reveal max-w-md text-ash text-sm sm:text-base" data-rv style="transition-delay:.1s">${lead}</p>` : ''}
    </div>`;

/** Colonne de texte (titre + paragraphes + complément) pour une mise en page en deux colonnes. */
export const side = (eyebrow, title, paras = [], extra = '', sticky = false) => `<div class="reveal${sticky ? ' lg:sticky lg:top-44 lg:self-start' : ''}" data-rv>
        <p class="eyebrow text-blood text-xs mb-4">${eyebrow}</p>
        <h2 class="display tighthead text-4xl sm:text-6xl text-bone mb-6">${title}</h2>
        ${paras.map(p => `<p class="text-ash text-sm sm:text-base max-w-md mb-4">${p}</p>`).join('\n        ')}
        ${extra}
      </div>`;

export const split = (left, right, cols = 'lg:grid-cols-[.9fr_1.1fr]', align = 'items-start') => `    <div class="grid ${cols} gap-12 lg:gap-20 ${align}">
      ${left}
      ${right}
    </div>`;

/** Grille de cartes numérotées : [[titre, texte, pastille?], …] */
export const stds = (items, { cols = 'sm:grid-cols-2', stagger = true } = {}) => `<div class="grid ${cols} gap-4 sm:gap-5">
${items.map(([t, p, chip], i) => `        <div class="std reveal${stagger && i % 2 ? ' sm:mt-8' : ''}" data-rv${delay(i)}>
          <div class="flex items-start justify-between gap-3"><span class="display text-5xl text-blood/25">${num(i)}</span>${chip ? `<span class="chip bg-coal text-bone px-3 py-1.5 rounded-full ring-1 ring-line">${chip}</span>` : ''}</div>
          <h3 class="font-extrabold text-bone text-lg mt-3 mb-2 leading-snug">${t}</h3>
          <p class="text-sm text-ash">${p}</p>
        </div>`).join('\n')}
      </div>`;

/** Lignes « tranche d'âge » : [[repère, titre, texte], …] */
export const poles = (items, width = 'w-24 sm:w-32') => items.map(([k, t, p]) => `        <div class="pole">
          <span class="display text-3xl sm:text-4xl text-blood ${width}">${k}</span>
          <div><h3 class="font-extrabold text-bone text-lg leading-snug">${t}</h3><p class="text-sm text-ash mt-1">${p}</p></div>
        </div>`).join('\n');

/** Carte avec photo : { image, alt, chip, eyebrow, title, text, tags, link:[libellé, href] } */
export const photoCard = (c, i = 0, ratio = 'aspect-[4/3]') => `      <article class="lead-card reveal" data-rv${delay(i)}>
        <div class="portrait relative ${ratio} overflow-hidden bg-gradient-to-br from-rust to-[#2A0E12]">
        ${pic(c.image, c.alt)}
          ${c.chip ? `<span class="absolute top-4 left-4 chip bg-white text-bone px-3 py-1.5 rounded-full">${c.chip}</span>` : ''}
        </div>
        <div class="p-6 sm:p-7 flex flex-col grow">
          <p class="eyebrow text-[10px] text-blood mb-2">${c.eyebrow}</p>
          <h3 class="display text-3xl text-bone mb-3">${c.title}</h3>
          <p class="text-sm text-ash mb-5">${c.text}</p>
          ${c.tags ? `<ul class="flex flex-wrap gap-2 mb-6">${c.tags.map(t => `<li class="text-[11px] font-bold px-3 py-1.5 rounded-full ring-1 ring-line text-bone/90">${t}</li>`).join('')}</ul>` : ''}
          ${c.link ? `<p class="mt-auto">${textLink(c.link[0], c.link[1])}</p>` : ''}
        </div>
      </article>`;

/** Photo seule, coins arrondis, ombre teintée. */
export const photo = (file, alt, { ratio = 'aspect-[4/3]', chip = '', note = '' } = {}) => `<div class="reveal relative ${ratio} rounded-3xl overflow-hidden bg-gradient-to-br from-rust to-[#2A0E12] ${SHADOW_PHOTO}" data-rv>
        ${pic(file, alt)}
        ${chip ? `<span class="absolute top-5 left-5 chip bg-white text-bone px-3 py-1.5 rounded-full">${chip}</span>` : ''}
        ${note ? `<p class="absolute bottom-5 left-6 right-6 display text-2xl sm:text-3xl text-white">${note}</p>` : ''}
      </div>`;

/** Bande photo pleine largeur avec citation. */
export const band = (file, alt, quote, cite) => `
<!-- ================= BANDE PHOTO ================= -->
<section class="relative" aria-label="${cite}">
  <div class="relative h-[52vh] min-h-[320px] max-h-[520px] overflow-hidden bg-gradient-to-r from-[#15151A] via-rust to-[#2A0E12]">
        ${pic(file, alt)}
    <div class="absolute inset-0 flex items-end">
      <blockquote class="reveal max-w-7xl mx-auto w-full px-5 sm:px-8 pb-10 sm:pb-14 text-white" data-rv>
        <p class="display tighthead text-3xl sm:text-5xl lg:text-6xl max-w-4xl">${quote}</p>
        <footer class="eyebrow text-[10px] sm:text-xs text-white/75 mt-4">${cite}</footer>
      </blockquote>
    </div>
  </div>
</section>`;

/** Grand encart sombre photo + texte : { image, alt, chip, eyebrow, title, text, points:[[titre, détail]], link } */
export const feature = f => `    <article class="reveal on-dark relative rounded-3xl overflow-hidden bg-[#15151A] text-white grid lg:grid-cols-[1fr_1.15fr] shadow-[0_44px_80px_-44px_rgba(179,35,48,.65),0_20px_36px_-24px_rgba(21,21,26,.5)]" data-rv>
      <div class="relative min-h-[260px] lg:min-h-[420px] bg-gradient-to-br from-rust to-[#2A0E12] overflow-hidden">
        ${pic(f.image, f.alt)}
        ${f.chip ? `<span class="absolute top-5 left-5 chip bg-white text-bone px-3 py-1.5 rounded-full">${f.chip}</span>` : ''}
      </div>
      <div class="relative p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
        <p class="eyebrow text-[11px] text-ember mb-3">${f.eyebrow}</p>
        <h3 class="display tighthead text-3xl sm:text-5xl mb-5">${f.title}</h3>
        <p class="text-white/75 text-sm sm:text-base mb-7 max-w-lg">${f.text}</p>
        ${f.points ? `<ul class="grid sm:grid-cols-3 gap-4 text-sm">
          ${f.points.map(([t, s]) => `<li class="border-t border-white/20 pt-3"><span class="block font-extrabold">${t}</span><span class="text-white/65 text-xs">${s}</span></li>`).join('\n          ')}
        </ul>` : ''}
        ${f.link ? `<p class="mt-8">${textLink(f.link[0], f.link[1])}</p>` : ''}
      </div>
    </article>`;

/** Rangée de cartes-liens : [[titre, texte, href], …] */
export const links = (items, cols = 'sm:grid-cols-2 lg:grid-cols-3') => `    <div class="grid ${cols} gap-4 sm:gap-5">
${items.map(([t, p, h], i) => `      <a href="${h}" class="linkcard reveal" data-rv${delay(i % 3)}>
        <span class="flex items-center justify-between gap-3"><span class="font-extrabold text-bone text-lg leading-snug">${t}</span>${ARROW}</span>
        <span class="text-sm text-ash">${p}</span>
      </a>`).join('\n')}
    </div>`;

/** Étapes : [[titre, texte, repère?], …] — le repère remplace le numéro (ex. une heure). */
export const steps = (items, cols = 'sm:grid-cols-2 lg:grid-cols-4') => `    <ol class="grid ${cols} gap-4 sm:gap-5">
${items.map(([t, p, k], i) => `      <li class="std reveal" data-rv${delay(i)}>
        <span class="display text-4xl text-blood">${k || i + 1}</span>
        <h3 class="font-extrabold text-bone text-base mt-3 mb-1.5 leading-snug">${t}</h3>
        <p class="text-sm text-ash">${p}</p>
      </li>`).join('\n')}
    </ol>`;

export const callout = (html, cls = '') => `<div class="callout reveal text-sm text-ash ${cls}" data-rv>${html}</div>`;

/** Tableau : en-têtes + lignes (amount = dernière colonne alignée à droite). */
export const table = (headers, rows, { amount = false } = {}) => `    <div class="reveal overflow-x-auto rounded-2xl border border-line shadow-[0_1px_2px_rgba(21,21,26,.04),0_14px_30px_-24px_rgba(21,21,26,.3)]" data-rv>
      <table class="tbl">
        <thead><tr>${headers.map((h, i) => `<th${amount && i === headers.length - 1 ? ' style="text-align:right"' : ''}>${h}</th>`).join('')}</tr></thead>
        <tbody>
${rows.map(r => `          <tr>${r.map((c, i) => `<td${amount && i === r.length - 1 ? ' class="amount"' : ''}>${c}</td>`).join('')}</tr>`).join('\n')}
        </tbody>
      </table>
    </div>`;

/** Questions fréquentes : [[question, réponse], …] */
export const faq = items => `<div class="faq reveal" data-rv>
${items.map(([q, a]) => `        <details>
          <summary>${q}<svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke-linecap="round"/></svg></summary>
          <p class="answer">${a}</p>
        </details>`).join('\n')}
      </div>`;

/** Appel à l'action final : boutons [[libellé, href], …] ; note = ligne optionnelle sous le texte. */
export const cta = ({ id = 'rejoindre', eyebrow, title, text, buttons, note = '' }) => `
<!-- ================= APPEL À L'ACTION ================= -->
<section id="${id}" class="relative py-20 sm:py-28">
  <div class="max-w-7xl mx-auto px-5 sm:px-8">
    <div class="cta grain reveal on-dark relative rounded-3xl overflow-hidden px-7 py-12 sm:px-14 sm:py-16 text-white shadow-[0_50px_90px_-50px_rgba(179,35,48,.9),0_22px_40px_-26px_rgba(21,21,26,.45)]" data-rv>
      <div class="relative grid lg:grid-cols-[1.2fr_.8fr] gap-10 items-end">
        <div>
          <p class="eyebrow text-xs text-white/80 mb-4">${eyebrow}</p>
          <h2 class="display tighthead text-4xl sm:text-6xl mb-5">${title}</h2>
          <p class="text-white/85 text-sm sm:text-base max-w-lg">${text}</p>
          ${note ? `<p class="mt-6 pt-5 border-t border-white/25 text-sm text-white/85 max-w-lg">${note}</p>` : ''}
        </div>
        <div class="flex flex-col sm:flex-row lg:flex-col gap-3">
          ${buttons.map(([l, h], i) => `<a href="${h}" class="btn ${i ? 'btn-outline-white' : 'btn-white'} px-6 py-4 rounded-full text-sm">${l}</a>`).join('\n          ')}
        </div>
      </div>
    </div>
  </div>
</section>`;

/* ---------- Pied de page ---------- */
export function footer(current) {
  const col = (title, groups) => `<div>
          <p class="eyebrow text-[10px] text-ash mb-5">${title}</p>
          <ul class="space-y-3 text-sm font-semibold text-bone/85">
            ${groups.flatMap(g => g.items).map(([l, h]) => `<li><a href="${rel(h, current)}" class="foot-link">${l.replace(/&/g, '&amp;')}</a></li>`).join('\n            ')}
          </ul>
        </div>`;
  const g = label => MENU.find(m => m.label === label);
  return `<footer id="contact" class="relative pt-20 pb-10 bg-coal border-t border-line overflow-hidden">
  <div class="glow w-[24rem] h-[24rem] bg-rust/20 right-0 top-0"></div>
  <div class="relative max-w-7xl mx-auto px-5 sm:px-8">
    <div class="grid lg:grid-cols-[.8fr_1.2fr] gap-12 lg:gap-16 pb-14 border-b border-line">
      <div>
        <a href="index.html" class="logo-link inline-flex items-center gap-3 mb-7" aria-label="FC MNVDB — accueil">
          <svg viewBox="0 0 44 48" class="w-12 h-12" aria-hidden="true"><path d="${CREST_PATH}" fill="#101013" stroke="#E63946" stroke-width="2"/><text x="22" y="30" text-anchor="middle" font-family="Anton" font-size="17" fill="#F3EFE7">M</text></svg>
          <span><span class="block display text-2xl text-bone">FC MNVDB</span><span class="block text-[10px] eyebrow text-ash mt-1">Marcoussis · Nozay · Ville-du-Bois</span></span>
        </a>
        <ul class="space-y-3 text-sm text-ash max-w-sm">
          <li><span class="block text-bone font-semibold">Stade municipal</span><a href="https://maps.google.com/?q=78+Route+de+Nozay+91620+La+Ville-du-Bois" target="_blank" rel="noopener" class="foot-link">78 Route de Nozay, 91620 La Ville-du-Bois</a></li>
          <li><span class="block text-bone font-semibold">Email</span><a href="mailto:fc.mnvdb@free.fr" class="foot-link">fc.mnvdb@free.fr</a></li>
          <li><span class="block text-bone font-semibold">Secrétariat</span>Lun–Ven 10h–17h · Sam 10h–12h</li>
        </ul>
        <div class="flex flex-wrap gap-3 mt-7">
          <a href="inscription.html" class="btn btn-primary px-5 py-3 rounded-full text-sm">S'inscrire${ARROW}</a>
          <a href="espace.html" class="btn btn-ghost px-5 py-3 rounded-full text-sm">Espace Club</a>
        </div>
      </div>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
        ${col('Compétition', [g('Compétition')])}
        ${col('Loisir &amp; stages', [g('Loisir'), g('Stages')])}
        ${col('Espace Club &amp; actus', [g('Espace Club'), g('Actus')])}
        ${col('Le Club', [g('Le Club')])}
      </div>
    </div>
    <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ash text-center sm:text-left">
      <p>© <span id="year"></span> FC MNVDB — Football Club Marcoussis · Nozay · La Ville-du-Bois. Affilié FFF · District de l'Essonne.</p>
      <p>Visuels d'illustration libres de droits (Wikimedia Commons). <a href="clubs.html" class="foot-link font-semibold text-bone">Vous dirigez un club ? Découvrir l'offre →</a></p>
    </div>
  </div>
</footer>`;
}

/* ---------- Page complète ---------- */
export function page({ file, title, description, body, hasToc = false, css = '', script = '' }) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title} — FC MNVDB</title>
<meta name="description" content="${description}" />
<meta name="theme-color" content="#E63946" />
<meta property="og:type" content="website" />
<meta property="og:locale" content="fr_FR" />
<meta property="og:title" content="${title} — FC MNVDB" />
<meta property="og:description" content="${description}" />
<script src="https://cdn.tailwindcss.com"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Manrope:wght@400;500;600;700;800&family=Archivo:wght@600;700;800&display=swap" rel="stylesheet">
<script>
  tailwind.config = { theme: { extend: {
    colors: { ink:'#FFFFFF', coal:'#F6F3EE', panel:'#FFFFFF', panel2:'#F6F3EE', line:'#E7E3DC',
      blood:'#E63946', ember:'#FF4D5A', rust:'#B32330', gold:'#F4A261', mint:'#34D399', bone:'#15151A', ash:'#6E6C72' },
    fontFamily: { display:['Anton','sans-serif'], alt:['Archivo','sans-serif'], body:['Manrope','sans-serif'] },
  } } };
</script>
<style>
  html{ scroll-padding-top:${hasToc ? '9.5rem' : '6rem'}; }
${BASE_CSS}
${NAV_CSS}${css}</style>
</head>
<body class="antialiased">
<!-- Page générée par « node scripts/build-pages.mjs » : modifier scripts/site/, pas ce fichier. -->

${navHTML(file)}

<main>

${body}

</main>

${footer(file)}

<script>
${PAGE_JS}
${script}
</script>
<script src="contact.js"></script>
</body>
</html>
`;
}
