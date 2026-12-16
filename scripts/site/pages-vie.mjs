// Pages issues de l'ancienne page d'accueil : actualités (+ vidéos, réseaux) et effectif public.
// Contenus d'attente (articles, vidéos, joueurs) à remplacer par ceux du club.
import { ARROW, banner, toc, section, head, cta, textLink, pic } from './shell.mjs';

const MAIL = 'mailto:fc.mnvdb@free.fr';
const GO = '<svg class="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLAY = '<svg class="w-6 h-6 text-white ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
const LOCK = '<svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>';

/* Cartes à survol (même mouvement que sur l'accueil) */
const CARD_CSS = `  .card{ transition:transform .45s cubic-bezier(.2,.8,.2,1); }
  .card:hover{ transform:translateY(-6px); }
  .card:hover .card-img{ transform:scale(1.06); }
  .card-img{ transition:transform .7s cubic-bezier(.2,.8,.2,1); }
  .card:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); }
`;

/* ============================== ACTUS & ÉVÉNEMENTS ============================== */
const video = (title, kind, label, grad, i) => `      <button type="button" data-vid="${title}" class="reveal card group relative rounded-2xl overflow-hidden aspect-video text-left shadow-[0_30px_50px_-30px_rgba(179,35,48,.5),0_12px_22px_-16px_rgba(21,21,26,.4)]" data-rv${i ? ` style="transition-delay:.0${i * 6}s"` : ''}>
        <div class="absolute inset-0" style="background:linear-gradient(135deg,${grad},#09090B)"></div>
        <div class="absolute inset-0 grid place-items-center"><span class="w-16 h-16 rounded-full bg-blood/90 grid place-items-center transition-transform duration-300 group-hover:scale-110">${PLAY}</span></div>
        <div class="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent"><span class="chip text-white/80">${kind} · ${label}</span><p class="display text-xl text-white">${title}</p></div>
      </button>`;

const actus = {
  file: 'actus.html',
  title: 'Actualités & événements',
  hasToc: true,
  description: "Les actualités du FC MNVDB : résultats marquants, inscriptions, section féminine, boutique, vidéos et réseaux sociaux du club.",
  css: CARD_CSS,
  body: [
    banner({
      here: 'Actus &amp; événements', word: 'Actus',
      eyebrow: 'La vie du club, semaine après semaine',
      title: 'Actualités<br><span class="text-blood">&amp; événements</span>',
      lead: "Résultats marquants, inscriptions, temps forts en vidéo et publications du club : tout ce qui se passe au FC MNVDB, au même endroit.",
      ctas: [['Calendrier &amp; résultats', 'index.html#agenda'], ['Envoyer photos &amp; infos', MAIL + '?subject=Photos%20et%20infos%20%C3%A0%20partager']],
      image: 'soir.jpg', alt: 'Match de football disputé en soirée sous les projecteurs',
      caption: ['Saison 2026/27', 'Actus · Vidéos<br>Réseaux'],
    }),
    toc([['Actualités', 'actu'], ['Vidéos', 'videos'], ['Réseaux sociaux', 'reseaux']]),

    section('actu', head('01 — Actualités', 'La vie<br>du club.',
      "Les dernières nouvelles du FC MNVDB. Les articles complets arrivent avec la saison : ces aperçus donnent le ton.") + `
    <div class="grid lg:grid-cols-3 gap-6">
      <a href="#actu" class="reveal card group relative lg:row-span-2 rounded-2xl overflow-hidden border border-line bg-panel min-h-[26rem] flex flex-col justify-end shadow-[0_1px_2px_rgba(21,21,26,.04),0_14px_30px_-24px_rgba(21,21,26,.3)]" data-rv>
        <img loading="lazy" decoding="async" src="brand_assets/actu-coupe.jpg" alt="" class="card-img absolute inset-0 w-full h-full object-cover img-treat" onerror="this.style.opacity=0" />
        <div class="absolute inset-0 bg-gradient-to-br from-rust/50 to-ink -z-10"></div>
        <div class="crest-fallback"><svg viewBox="0 0 44 48" fill="none" stroke="white" stroke-width="1.5" aria-hidden="true"><path d="M22 1L42 9v16c0 12-8.5 18.5-20 22C10.5 43.5 2 37 2 25V9L22 1z"/></svg></div>
        <div class="img-red"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent"></div>
        <div class="relative p-7">
          <span class="chip px-3 py-1 rounded-full bg-blood text-white">À la une</span>
          <h3 class="display text-3xl sm:text-4xl text-bone mt-4 leading-tight">Coupe de France : le petit poucet crée la sensation</h3>
          <p class="text-ash text-sm mt-3 max-w-md">Retour sur l'exploit de nos Séniors qui ont fait trembler un club de division supérieure.</p>
          <span class="inline-flex items-center gap-2 text-blood font-semibold text-sm mt-5">Lire l'article ${GO}</span>
        </div>
      </a>
      <a href="#actu" class="reveal card group relative rounded-2xl overflow-hidden border border-line bg-panel p-6 flex flex-col justify-between shadow-[0_1px_2px_rgba(21,21,26,.04),0_14px_30px_-24px_rgba(21,21,26,.3)]" data-rv style="transition-delay:.06s">
        <div>
          <div class="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-rust to-[#2A0E12]">${pic('loisir.jpg', 'Partie de football en fin de journée')}</div>
          <span class="chip text-blood">Vétérans</span>
          <h3 class="display text-2xl text-bone mt-2 leading-tight">Champions de l'Essonne +35 !</h3>
          <p class="text-sm text-ash mt-2">Nos vétérans décrochent la Coupe de l'Essonne au terme d'une saison exceptionnelle.</p>
        </div>
        <span class="text-xs text-ash mt-6 font-semibold">Compétition · Palmarès</span>
      </a>
      <a href="inscription.html" class="reveal card group relative rounded-2xl overflow-hidden bg-blood text-white p-6 flex flex-col justify-between shadow-[0_24px_50px_-22px_rgba(230,57,70,.6)]" data-rv style="transition-delay:.12s">
        <div>
          <span class="chip text-white/80">Recrutement</span>
          <h3 class="display text-2xl mt-2 leading-tight">Inscriptions ouvertes — saison 2026/2027</h3>
          <p class="text-sm text-white/85 mt-2">Rejoignez le FC MNVDB dès maintenant. Toutes catégories, filles et garçons.</p>
        </div>
        <span class="inline-flex items-center gap-2 font-semibold text-sm mt-6">Je m'inscris ${GO}</span>
      </a>
      <a href="feminines.html" class="reveal card group relative rounded-2xl overflow-hidden border border-line bg-panel p-6 flex flex-col justify-between shadow-[0_1px_2px_rgba(21,21,26,.04),0_14px_30px_-24px_rgba(21,21,26,.3)]" data-rv style="transition-delay:.06s">
        <div>
          <div class="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-rust to-[#2A0E12]">${pic('feminines-2.jpg', 'Joueuses disputant un match de football féminin')}</div>
          <span class="chip text-blood">Section féminine</span>
          <h3 class="display text-2xl text-bone mt-2 leading-tight">Le foot féminin monte en puissance</h3>
          <p class="text-sm text-ash mt-2">De plus en plus de licenciées : découvrez nos créneaux et venez essayer.</p>
        </div>
        <span class="text-xs text-ash mt-6 font-semibold">Club · Développement</span>
      </a>
      <a href="boutique.html" class="reveal card group relative rounded-2xl overflow-hidden border border-line bg-panel p-6 flex flex-col justify-between shadow-[0_1px_2px_rgba(21,21,26,.04),0_14px_30px_-24px_rgba(21,21,26,.3)]" data-rv style="transition-delay:.12s">
        <div>
          <span class="chip text-blood">Boutique</span>
          <h3 class="display text-2xl text-bone mt-2 leading-tight">La nouvelle collection est arrivée</h3>
          <p class="text-sm text-ash mt-2">Maillots, survêtements et accessoires aux couleurs du club, à commander en ligne.</p>
        </div>
        <span class="text-xs text-ash mt-6 font-semibold">Équipement · 2026</span>
      </a>
    </div>`),

    section('videos', head('02 — Vidéos', 'Le club<br>en images.',
      "Résumés de matchs, gestes techniques et temps forts du club — à retrouver en vidéo.") + `
    <div class="grid lg:grid-cols-3 gap-6">
${video('MNVDB 3-1 Longjumeau', 'Résumé de match', '3:24', '#B32330', 0)}
${video('Le but d’Emma', 'But de la semaine', '0:42', '#1f6f54', 1)}
${video('Une journée à l’école de foot', 'Immersion', '2:10', '#2b4a8b', 2)}
    </div>
    <p class="reveal text-sm text-ash mt-8" data-rv>Lecteur de démonstration : les vidéos YouTube ou Facebook du club se brancheront ici.</p>`, { alt: true, glow: 'bg-rust/20 right-0 top-10' }),

    section('reseaux', head('03 — Réseaux sociaux', 'Suivez-nous<br>au quotidien.',
      "Convocations de dernière minute, photos de match et annonces : le plus rapide, ce sont nos pages Facebook et Instagram.") + `
    <div class="grid lg:grid-cols-2 gap-6 items-start">
      <div class="reveal card overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_1px_2px_rgba(21,21,26,.04),0_14px_30px_-24px_rgba(21,21,26,.3)]" data-rv>
        <div class="flex items-center gap-3 p-5 border-b border-line">
          <span class="w-10 h-10 rounded-xl grid place-items-center text-white" style="background:#1877F2"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1z"/></svg></span>
          <div class="flex-1"><p class="font-bold text-bone">FC MNVDB</p><p class="text-xs text-ash">Dernière publication · Facebook</p></div>
          <a href="https://www.facebook.com/FC.MNVDB/" target="_blank" rel="noopener" class="btn btn-ghost px-3 py-1.5 rounded-full text-xs">Suivre</a>
        </div>
        <div class="bg-coal p-3 flex justify-center">
          <iframe title="Dernière publication Facebook FC MNVDB" src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2FFC.MNVDB%2F&tabs=timeline&width=500&height=520&small_header=true&adapt_container_width=true&hide_cover=true&show_facepile=false" width="100%" height="520" style="border:none;overflow:hidden;border-radius:.6rem" scrolling="no" frameborder="0" allowfullscreen="true" allow="clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy"></iframe>
        </div>
        <p class="text-[11px] text-ash text-center px-4 py-3 border-t border-line">Publication de la page Facebook officielle (rendu aux couleurs de Facebook).</p>
      </div>
      <div class="reveal card overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_1px_2px_rgba(21,21,26,.04),0_14px_30px_-24px_rgba(21,21,26,.3)]" data-rv style="transition-delay:.08s">
        <div class="flex items-center gap-3 p-5 border-b border-line">
          <span class="w-10 h-10 rounded-xl grid place-items-center text-white" style="background:linear-gradient(45deg,#F4A261,#E63946,#8a5a8b)"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></span>
          <div class="flex-1"><p class="font-bold text-bone">@fcmnvdb</p><p class="text-xs text-ash">Dernière publication · Instagram</p></div>
          <a href="https://www.instagram.com/fcmnvdb/" target="_blank" rel="noopener" class="btn btn-ghost px-3 py-1.5 rounded-full text-xs">Suivre</a>
        </div>
        <div class="relative">
          <img loading="lazy" decoding="async" src="brand_assets/hero.webp" alt="" class="w-full aspect-[4/5] object-cover" style="object-position:center 22%" onerror="this.style.opacity=0">
          <div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent"></div>
          <p class="absolute bottom-0 inset-x-0 p-5 text-sm text-bone font-medium leading-snug">🔴⚫ Un club, une famille, une passion. Belle victoire de nos U15 ce week-end — bravo les jeunes ! <span class="text-ash">#FCMNVDB #Essonne #Marcoussis</span></p>
        </div>
        <div class="flex items-center gap-5 px-5 py-4">
          <span class="flex items-center gap-1.5 text-sm font-semibold text-bone"><svg class="w-5 h-5 text-blood" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7-4.35-9.5-8.5C1 9 3 5.5 6.5 5.5c2 0 3.4 1.1 5.5 3.5 2.1-2.4 3.5-3.5 5.5-3.5C21 5.5 23 9 21.5 12.5 19 16.65 12 21 12 21z"/></svg>214</span>
          <span class="flex items-center gap-1.5 text-sm text-ash"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 01-9 8.5 9 9 0 01-4-.9L3 21l1.9-5A8.4 8.4 0 1121 11.5z"/></svg>9</span>
          ${textLink('Voir sur Instagram', 'https://www.instagram.com/fcmnvdb/', 'ml-auto text-xs')}
        </div>
        <p class="text-[11px] text-ash text-center px-4 py-3 border-t border-line">Aperçu de démonstration — le vrai fil se branche via un widget Instagram.</p>
      </div>
    </div>`),

    cta({
      id: 'partager', eyebrow: 'Vous avez une info ?', title: 'Photos, résultats,<br>bons moments.',
      text: "Parents, joueurs, éducateurs : envoyez-nous vos photos et vos infos, elles alimentent les actualités et les réseaux du club.",
      buttons: [['Envoyer photos &amp; infos', MAIL + '?subject=Photos%20et%20infos%20%C3%A0%20partager'], ['Voir le calendrier', 'index.html#agenda']],
    }),

    `<!-- Lecteur vidéo (démonstration) -->
<div id="vidModal" class="fixed inset-0 z-[70] hidden items-center justify-center p-5 bg-black/85 backdrop-blur-sm">
  <div class="w-full max-w-3xl">
    <div class="aspect-video rounded-2xl overflow-hidden grid place-items-center relative" style="background:linear-gradient(135deg,#1C1C21,#09090B)">
      <div class="text-center px-6">
        <span class="w-16 h-16 rounded-full bg-blood grid place-items-center mx-auto mb-4">${PLAY.replace('ml-1', 'ml-1 w-7 h-7')}</span>
        <p class="display text-2xl text-white" id="vidTitle">Vidéo</p>
        <p class="text-white/60 text-xs mt-2">Lecteur de démonstration — vos vidéos YouTube / Facebook se branchent ici.</p>
      </div>
    </div>
    <div class="text-center"><button type="button" id="vidClose" class="btn btn-white mt-4 px-6 py-2.5 rounded-full text-sm">Fermer ✕</button></div>
  </div>
</div>`,
  ].join('\n'),
  script: `/* Lecteur vidéo (démonstration) */
(function(){
  const m = document.getElementById('vidModal'), t = document.getElementById('vidTitle');
  if (!m) return;
  const open = title => { t.textContent = title; m.classList.remove('hidden'); m.classList.add('flex'); };
  const close = () => { m.classList.add('hidden'); m.classList.remove('flex'); };
  document.querySelectorAll('[data-vid]').forEach(b => b.addEventListener('click', () => open(b.dataset.vid)));
  document.getElementById('vidClose').addEventListener('click', close);
  m.addEventListener('click', e => { if (e.target === m) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();`,
};

/* ============================== EFFECTIF & JOUEURS ============================== */
const joueurs = {
  file: 'joueurs.html',
  title: 'Effectif & joueurs',
  description: "L'effectif public du FC MNVDB : prénom, catégorie et poste. Statistiques, notes et vidéos sont réservées aux membres connectés à l'Espace Club.",
  css: `  /* Fiches joueurs (simplifiées, publiques) */
  .ptile{ transition:transform .35s cubic-bezier(.2,.8,.2,1); box-shadow:0 1px 2px rgba(21,21,26,.04), 0 12px 26px -22px rgba(21,21,26,.28); }
  .ptile:hover{ transform:translateY(-4px); }
  .ptile:active{ transform:translateY(0) scale(.99); }
  .ptile:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px var(--blood); }
  .pcat-chip{ font-family:'Archivo',sans-serif; font-weight:700; letter-spacing:.08em; text-transform:uppercase; font-size:.7rem; padding:.5rem 1.1rem; border-radius:999px; transition:transform .25s cubic-bezier(.2,.8,.2,1); }
  .pcat-chip[aria-pressed="true"]{ background:var(--blood); color:#fff; box-shadow:0 8px 20px -8px rgba(230,57,70,.5); }
  .pcat-chip[aria-pressed="false"]{ background:transparent; color:#6E6C72; box-shadow:inset 0 0 0 1px #E7E3DC; }
  .pcat-chip:hover{ color:#15151A; transform:translateY(-1px); }
  .pcat-chip:active{ transform:translateY(0); }
  .pcat-chip:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); }
  .pm-close{ transition:transform .25s cubic-bezier(.2,.8,.2,1); }
  .pm-close:hover{ transform:rotate(90deg); color:var(--blood); }
  .pm-close:focus-visible{ outline:none; box-shadow:0 0 0 3px #FFFFFF, 0 0 0 5px rgba(230,57,70,.6); }
`,
  body: [
    banner({
      crumbs: [['Espace Club', 'espace.html']], here: 'Effectif &amp; joueurs', word: 'Équipe', small: true,
      eyebrow: "L'équipe",
      title: 'Notre<br><span class="text-blood">effectif</span>',
      lead: "Les fiches publiques ne montrent que le nom, la catégorie et le poste. Statistiques, notes de match et vidéos complètes sont réservées aux membres connectés à l'Espace Club.",
      ctas: [['Se connecter à l\'Espace Club', 'espace.html#joueur'], ['Inscription en ligne', 'inscription.html']],
      image: 'gardiens-silhouette.jpg', alt: 'Silhouette d\'un gardien de but captant le ballon',
      caption: ['Saison 2026/27', 'Fiches publiques<br>sans statistiques'],
    }),

    section('effectif', head('01 — Effectif', 'Une place pour<br>chaque joueur.',
      "Filtrez par catégorie, puis ouvrez une fiche. Pour les statistiques et les vidéos, connectez-vous.") + `
    <div class="reveal flex flex-wrap items-center gap-2 mb-8" data-rv>
      <button type="button" class="pcat-chip" data-cat="tous" aria-pressed="true">Tous</button>
      <button type="button" class="pcat-chip" data-cat="U15" aria-pressed="false">U15</button>
      <button type="button" class="pcat-chip" data-cat="U13" aria-pressed="false">U13</button>
      <button type="button" class="pcat-chip" data-cat="F U15" aria-pressed="false">Féminines U15</button>
    </div>
    <div id="rosterGrid" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"></div>
    <p class="reveal text-sm text-ash mt-8 flex items-center gap-2" data-rv><span class="text-blood">${LOCK}</span>Aucune statistique n'est publiée sur le site public : elles vivent uniquement dans l'Espace Club, après connexion.</p>`, { glow: 'bg-blood/10 -right-40 top-10' }),

    cta({
      id: 'espace', eyebrow: 'Espace Club', title: 'Vos stats,<br>vos vidéos.',
      text: "Joueurs, parents et éducateurs retrouvent dans l'Espace Club les notes de match, les statistiques, les convocations et les vidéos complètes.",
      buttons: [['Se connecter', 'espace.html#joueur'], ['Comment ça marche ?', 'espace.html']],
    }),

    `<!-- Fiche joueur (simplifiée, publique) -->
<div id="playerModal" class="fixed inset-0 z-[65] hidden items-center justify-center p-4 sm:p-6 bg-[#15151A]/60 backdrop-blur-sm overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="pmName">
  <div class="w-full max-w-sm my-auto bg-panel border border-line rounded-2xl p-6 sm:p-7 shadow-[0_40px_70px_-40px_rgba(21,21,26,.7)]">
    <div class="flex items-start justify-between gap-4 mb-5">
      <div class="flex items-center gap-3">
        <div id="pmAvatar" class="w-14 h-14 rounded-full bg-blood/10 text-blood grid place-items-center shrink-0"></div>
        <div>
          <p class="eyebrow text-[10px] text-blood mb-1" id="pmCat">—</p>
          <h3 class="display text-2xl text-bone" id="pmName">—</h3>
        </div>
      </div>
      <button type="button" id="pmClose" aria-label="Fermer" class="pm-close w-10 h-10 shrink-0 rounded-full ring-1 ring-line text-bone grid place-items-center">
        <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" stroke-linecap="round"/></svg>
      </button>
    </div>
    <p class="text-ash text-sm leading-relaxed mb-5" id="pmBio">—</p>
    <div class="rounded-xl border border-line bg-coal p-4 mb-3">
      <div class="relative aspect-video rounded-lg overflow-hidden mb-3" style="background:linear-gradient(135deg,#E7E3DC,#F6F3EE)">
        <div class="absolute inset-0 grid place-items-center"><span class="w-11 h-11 rounded-full bg-white/80 grid place-items-center shadow-sm"><svg class="w-4 h-4 text-ash" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span></div>
        <span class="absolute top-2 right-2 inline-flex items-center gap-1 chip bg-[#15151A]/70 text-white px-2 py-1 rounded-full">${LOCK}Verrouillé</span>
      </div>
      <div class="flex items-start gap-2.5">
        <span class="text-blood shrink-0 mt-0.5">${LOCK.replace('w-3 h-3', 'w-4 h-4')}</span>
        <p class="text-xs text-ash leading-relaxed">Statistiques, notes de match et vidéos complètes réservées aux membres.</p>
      </div>
    </div>
    <a href="espace.html#joueur" class="btn btn-primary w-full py-3 rounded-full text-sm">Se connecter à l'Espace Club${ARROW}</a>
  </div>
</div>`,
  ].join('\n'),
  script: `/* Effectif public, simplifié — aucune statistique exposée. Les notes, buts et vidéos vivent uniquement côté Espace Club. */
(function(){
  const ROSTER = [
    { id:1, name:"Lucas Martin",  cat:"U15",   pos:"Attaquant",  num:9,  bio:"Licencié U15, poste attaquant." },
    { id:2, name:"Yanis Benali",  cat:"U15",   pos:"Milieu",     num:8,  bio:"Licencié U15, poste milieu de terrain." },
    { id:3, name:"Théo Rousseau", cat:"U15",   pos:"Défenseur",  num:4,  bio:"Licencié U15, poste défenseur." },
    { id:4, name:"Adam Cissé",    cat:"U15",   pos:"Gardien",    num:1,  bio:"Licencié U15, poste gardien de but." },
    { id:5, name:"Nathan Petit",  cat:"U13",   pos:"Ailier",     num:7,  bio:"Licencié U13, poste ailier." },
    { id:6, name:"Emma Garnier",  cat:"F U15", pos:"Milieu",     num:10, bio:"Licenciée Féminines U15, poste milieu de terrain." },
    { id:7, name:"Rayan Faure",   cat:"U13",   pos:"Défenseur",  num:5,  bio:"Licencié U13, poste défenseur." },
    { id:8, name:"Léa Dubois",    cat:"F U15", pos:"Attaquante", num:11, bio:"Licenciée Féminines U15, poste attaquante." },
  ];
  const avatar = () => '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" stroke-linecap="round"/></svg>';
  const grid = document.getElementById('rosterGrid'), modal = document.getElementById('playerModal');
  if (!grid || !modal) return;
  const tile = p => '<button type="button" data-player-id="' + p.id + '" class="ptile text-left rounded-2xl border border-line bg-panel p-5" aria-haspopup="dialog">'
    + '<div class="w-14 h-14 rounded-full bg-blood/10 text-blood grid place-items-center mb-4">' + avatar() + '</div>'
    + '<p class="font-bold text-bone leading-tight mb-0.5">' + p.name + '</p>'
    + '<p class="text-xs text-ash">' + p.cat + ' · #' + p.num + ' · ' + p.pos + '</p></button>';
  function render(cat){
    const list = cat === 'tous' ? ROSTER : ROSTER.filter(p => p.cat === cat);
    grid.innerHTML = list.map(tile).join('');
    grid.querySelectorAll('[data-player-id]').forEach(b => b.addEventListener('click', () => open(Number(b.dataset.playerId))));
  }
  function open(id){
    const p = ROSTER.find(x => x.id === id); if (!p) return;
    document.getElementById('pmAvatar').innerHTML = avatar();
    document.getElementById('pmCat').textContent = p.cat + ' · #' + p.num + ' · ' + p.pos;
    document.getElementById('pmName').textContent = p.name;
    document.getElementById('pmBio').textContent = p.bio;
    modal.classList.remove('hidden'); modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    if (modal.classList.contains('hidden')) return;
    modal.classList.add('hidden'); modal.classList.remove('flex');
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.pcat-chip').forEach(chip => chip.addEventListener('click', () => {
    document.querySelectorAll('.pcat-chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
    chip.setAttribute('aria-pressed', 'true');
    render(chip.dataset.cat);
  }));
  document.getElementById('pmClose').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  render('tous');
})();`,
};

export default [actus, joueurs];
