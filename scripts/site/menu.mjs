// Menus du site — source unique, utilisée par toutes les pages (voir scripts/build-pages.mjs).
// Structure : Compétition · Loisir · Espace Club · Stages & entraînement · Actus & événements · Le Club.
const MAIL = 'mailto:fc.mnvdb@free.fr';
export const MENU = [
  { label: 'Compétition', href: 'competition.html', wide: true, items: [
    ['Essais & détection', 'essais.html'],
    ['Football masculin', 'garcons.html'],
    ['Football féminin', 'feminines.html'],
    ['Encadrement & direction', 'encadrement.html'],
    ['Engagement & cotisations', 'engagement.html'],
    ['Développement du joueur', 'developpement.html'],
    ['Gardiens de but', 'gardiens.html'],
    ['Parcours & orientation', 'parcours.html'],
  ] },
  { label: 'Loisir', href: 'loisir.html', items: [
    ['Foot ados', 'loisir.html#ados'],
    ["Phase d'automne", 'loisir.html#automne'],
    ['Phase de printemps', 'loisir.html#printemps'],
  ] },
  { label: 'Espace Club', href: 'espace.html', accent: true, items: [
    ['Espace joueur — ma carte', 'espace.html#joueur'],
    ['Coachs, parents & dirigeants', 'espace.html'],
    ['Inscription en ligne', 'inscription.html'],
    ['Effectif & joueurs', 'index.html#joueurs'],
  ] },
  { label: 'Stages', more: ' & entraînement', href: 'stages.html', items: [
    ['Perfectionnement', 'stages.html#perfectionnement'],
    ["Stages d'été", 'stages.html#ete'],
    ['Stages des vacances scolaires', 'stages.html#vacances'],
  ] },
  { label: 'Actus', more: ' & événements', href: 'index.html#actu', items: [
    ['Actualités', 'index.html#actu'],
    ['Calendrier & résultats', 'index.html#agenda'],
    ['Envoyer photos & infos', MAIL + '?subject=Photos%20et%20infos%20%C3%A0%20partager'],
  ] },
  { label: 'Le Club', href: 'club.html', items: [
    ['Bureau & comité directeur', 'club.html#bureau'],
    ['Encadrement & direction', 'encadrement.html'],
    ['Terrains & installations', 'index.html#installations'],
    ['Devenir partenaire', 'club.html#partenariat'],
    ['Nos partenaires', 'club.html#partenaires'],
    ['Faire un don', 'club.html#don'],
    ['Aide & contact', 'club.html#aide'],
    ['Boutique du club', 'boutique.html'],
  ] },
];

const esc = s => s.replace(/&/g, '&amp;');
const CHEV = '<svg class="chev w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LOGIN = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARROW = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CREST = '<svg viewBox="0 0 44 48" class="w-11 h-11" aria-hidden="true"><path d="M22 1L42 9v16c0 12-8.5 18.5-20 22C10.5 43.5 2 37 2 25V9L22 1z" fill="#101013" stroke="#E63946" stroke-width="2"/><text x="22" y="30" text-anchor="middle" font-family="Anton" font-size="17" fill="#F3EFE7">M</text></svg>';

/** Lien relatif à la page courante : sur index.html, « index.html#club » devient « #club ». */
export const rel = (href, current) => href.startsWith(current + '#') ? href.slice(current.length) : href;
const groupOf = current => current === 'index.html' ? null
  : MENU.find(g => g.href === current || g.items.some(([, h]) => h.split('#')[0] === current));

export function navHTML(current) {
  const active = groupOf(current);
  const desktop = MENU.map(g => {
    const items = g.items.map(([l, h]) => `          <a href="${rel(h, current)}" class="mega-item"${h === current ? ' aria-current="page"' : ''}>${esc(l)}</a>`).join('\n');
    const label = (g.accent ? LOGIN : '') + esc(g.label) + (g.more ? `<span class="hidden xl:inline">${esc(g.more)}</span>` : '');
    return `      <div class="mega-wrap">
        <a href="${rel(g.href, current)}" class="nav-link mega-trigger${g.accent ? ' text-blood' : ''}"${g === active ? ' aria-current="true"' : ''}>${label}${CHEV}</a>
        <div class="mega-panel${g.wide ? ' wide' : ''}"><div class="mega-panel-inner${g.wide ? ' mega-cols' : ''}">
${items}
        </div></div>
      </div>`;
  }).join('\n');

  const mobile = MENU.map(g => {
    const items = g.items.map(([l, h]) => `          <a href="${rel(h, current)}" class="mobile-close mob-link">${esc(l)}</a>`).join('\n');
    const overview = g.href.includes('#') || g.accent ? '' : `          <a href="${rel(g.href, current)}" class="mobile-close mob-link text-bone font-bold">Vue d'ensemble →</a>\n`;
    return `      <details class="mob-accordion py-2 border-b border-line"${g === active ? ' open' : ''}>
        <summary class="flex items-center justify-between${g.accent ? ' text-blood' : ''}">${esc(g.label + (g.more || ''))}<svg class="w-4 h-4 text-ash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
        <div class="flex flex-col gap-3 text-base font-medium text-ash pt-3 pb-1 pl-2">
${overview}${items}
        </div>
      </details>`;
  }).join('\n');

  const home = current === 'index.html' ? '#top' : 'index.html';
  return `<header id="nav" class="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-xl border-b border-line">
  <nav class="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-20" aria-label="Navigation principale">
    <a href="${home}" class="logo-link flex items-center gap-3" aria-label="FC MNVDB — accueil">
      ${CREST}
      <span class="leading-none">
        <span class="block display text-xl tracking-wide text-bone">MNVDB</span>
        <span class="block text-[9px] eyebrow text-ash mt-1 whitespace-nowrap">Football Club</span>
      </span>
    </a>

    <div class="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-semibold text-bone/85 whitespace-nowrap">
${desktop}
    </div>

    <div class="flex items-center gap-3">
      <a href="espace.html" class="hidden sm:inline-flex lg:hidden nav-link items-center gap-1.5 text-sm font-semibold text-blood whitespace-nowrap">${LOGIN}Espace Club</a>
      <a href="inscription.html" class="btn btn-primary hidden sm:inline-flex text-sm px-5 py-2.5 rounded-full whitespace-nowrap">S'inscrire${ARROW}</a>
      <button id="burger" type="button" aria-label="Menu" aria-controls="mobileMenu" aria-expanded="false" class="burger lg:hidden w-11 h-11 grid place-items-center rounded-full ring-1 ring-line text-bone">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke-linecap="round"/></svg>
      </button>
    </div>
  </nav>

  <div id="mobileMenu" class="lg:hidden hidden border-t border-line bg-white shadow-[0_34px_60px_-34px_rgba(179,35,48,.4),0_18px_30px_-22px_rgba(21,21,26,.3)]">
    <div class="px-6 py-6 flex flex-col gap-1 text-lg font-semibold max-h-[70vh] overflow-y-auto">
${mobile}
      <a href="inscription.html" class="mobile-close btn btn-primary mt-5 px-6 py-3.5 rounded-full text-sm">S'inscrire${ARROW}</a>
    </div>
  </div>
</header>`;
}

/** CSS du menu — identique sur toutes les pages. */
export const NAV_CSS = `  /* ===== Navigation & méga-menu (généré depuis scripts/site/menu.mjs) ===== */
  .nav-link{ position:relative; }
  .nav-link::after{ content:""; position:absolute; left:0; right:0; bottom:-4px; height:2px; background:var(--blood);
    transform:scaleX(0); transform-origin:left; transition:transform .3s cubic-bezier(.2,.8,.2,1); }
  .nav-link:hover::after,.nav-link:focus-visible::after,.nav-link[aria-current]::after{ transform:scaleX(1); }
  .nav-link:focus-visible{ outline:none; }
  .nav-link:active{ opacity:.7; }
  .logo-link{ border-radius:.6rem; transition:opacity .2s ease; }
  .logo-link:hover{ opacity:.85; }
  .logo-link:active{ opacity:.7; }
  .logo-link:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); }
  .burger{ transition:transform .3s cubic-bezier(.2,.8,.2,1); }
  .burger:hover{ background:#F6F3EE; }
  .burger:active{ transform:scale(.94); }
  .burger:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); }
  .mega-wrap{ position:relative; }
  .mega-trigger{ display:inline-flex; align-items:center; gap:.3rem; }
  .mega-trigger .chev{ transition:transform .3s cubic-bezier(.2,.8,.2,1); }
  .mega-wrap:hover .chev, .mega-wrap:focus-within .chev{ transform:rotate(180deg); }
  .mega-panel{ position:absolute; left:50%; top:100%; transform:translate(-50%,8px); width:16rem; padding-top:.75rem;
               opacity:0; visibility:hidden; pointer-events:none; transition:opacity .25s ease, transform .25s cubic-bezier(.2,.8,.2,1); z-index:40; }
  .mega-panel.wide{ width:31rem; }
  .mega-wrap:hover .mega-panel, .mega-wrap:focus-within .mega-panel{ opacity:1; visibility:visible; pointer-events:auto; transform:translate(-50%,0); }
  .mega-wrap:last-child .mega-panel{ left:auto; right:-1rem; transform:translate(0,8px); }
  .mega-wrap:last-child:hover .mega-panel, .mega-wrap:last-child:focus-within .mega-panel{ transform:translate(0,0); }
  .mega-panel-inner{ background:#FFFFFF; border:1px solid #E7E3DC; border-radius:1rem; padding:.5rem;
    box-shadow:0 30px 60px -28px rgba(179,35,48,.35), 0 18px 36px -22px rgba(21,21,26,.28); }
  .mega-cols{ display:grid; grid-template-columns:1fr 1fr; grid-auto-flow:column; grid-template-rows:repeat(4,auto); column-gap:.25rem; }
  .mega-item{ display:block; padding:.65rem .9rem; border-radius:.6rem; font-size:.84rem; font-weight:600; color:#15151A; white-space:normal; line-height:1.35;
    transition:background-color .2s ease, color .2s ease; }
  .mega-item:hover, .mega-item[aria-current]{ background:#F6F3EE; color:var(--blood); }
  .mega-item:focus-visible{ outline:none; background:#F6F3EE; color:var(--blood); box-shadow:inset 0 0 0 2px rgba(230,57,70,.55); }
  .mega-item:active{ opacity:.7; }
  .mob-accordion summary{ list-style:none; cursor:pointer; border-radius:.4rem; }
  .mob-accordion summary::-webkit-details-marker{ display:none; }
  .mob-accordion summary svg{ transition:transform .3s ease; }
  .mob-accordion[open] summary svg{ transform:rotate(180deg); }
  .mob-accordion summary:hover{ color:var(--blood); }
  .mob-accordion summary:active{ opacity:.7; }
  .mob-accordion summary:focus-visible, .mob-link:focus-visible{ outline:none; box-shadow:0 0 0 2px rgba(230,57,70,.6); }
  .mob-link{ border-radius:.3rem; }
  .mob-link:hover{ color:#15151A; }
  .mob-link:active{ opacity:.7; }
`;

/** Script du menu mobile pour les sous-pages (index.html a déjà le sien). */
export const NAV_JS = `/* Menu mobile */
(function(){
  const burger = document.getElementById('burger'), menu = document.getElementById('mobileMenu');
  const set = open => { menu.classList.toggle('hidden', !open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => set(menu.classList.contains('hidden')));
  document.querySelectorAll('.mobile-close').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
})();`;
