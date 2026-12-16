// Menus « Loisir », « Stages & entraînement » et « Le Club ».
// Calendriers, formules et organisation : contenus d'attente à valider par le club (aucun nom ni tarif inventé).
import { banner, toc, section, head, side, split, stds, poles, photo, band, links, steps, callout, faq, cta, textLink, ARROW, pic } from './shell.mjs';

const MAIL = 'mailto:fc.mnvdb@free.fr';

/* ============================== LOISIR ============================== */
const loisir = {
  file: 'loisir.html',
  title: 'Football loisir',
  hasToc: true,
  description: "Le football loisir au FC MNVDB : foot ados, phase d'automne, phase de printemps, vétérans et loisir adultes. Jouer pour le plaisir, sans classement.",
  body: [
    banner({
      here: 'Loisir', word: 'Plaisir',
      eyebrow: 'Jouer pour le plaisir',
      title: 'Football<br><span class="text-blood">loisir</span>',
      lead: "Le même club, les mêmes terrains, la même licence — sans le classement ni la pression du résultat. On vient pour jouer, progresser et retrouver les copains.",
      ctas: [['Découvrir le foot ados', '#ados'], ['S\'inscrire', 'inscription.html']],
      image: 'loisir.jpg', alt: 'Terrain de football éclairé en début de soirée',
      caption: ['Foot loisir', 'Ados · Adultes<br>Vétérans'],
    }),
    toc([['Foot ados', 'ados'], ['Phase d\'automne', 'automne'], ['Phase de printemps', 'printemps'], ['Adultes &amp; vétérans', 'adultes'], ['Nous rejoindre', 'rejoindre']]),

    section('ados', split(
      side('01 — Foot ados', 'Le foot,<br>sans la pression.', [
        "Tous les adolescents n'ont pas envie de jouer un championnat chaque week-end. Le foot ados est fait pour eux : un groupe, un éducateur, des séances rythmées et des matchs entre amis.",
        "On peut y débuter, y revenir après une pause, ou simplement y garder le plaisir du ballon à côté des études.",
      ], `<ul class="mt-6 space-y-3 text-sm text-bone font-semibold max-w-md">
          <li class="flex gap-3"><span class="text-blood">—</span>Ouvert aux débutants comme aux anciens licenciés</li>
          <li class="flex gap-3"><span class="text-blood">—</span>Des matchs amicaux plutôt qu'un classement</li>
          <li class="flex gap-3"><span class="text-blood">—</span>Une passerelle possible vers la compétition</li>
        </ul>`),
      photo('soir.jpg', 'Match de football disputé en soirée sous les projecteurs', { ratio: 'aspect-[4/3.4]', chip: 'Foot ados', note: 'Un ballon,<br>des copains.' }),
      'lg:grid-cols-[1fr_1fr]', 'items-center'), { glow: 'bg-gold/15 -left-40 top-24' }),

    section('automne', split(
      photo('loisir-automne.jpg', 'Ballon de football posé parmi les feuilles d\'automne', { ratio: 'aspect-[4/3.4]', chip: 'Sept. → déc.', note: 'On reprend<br>en douceur.' }),
      side('02 — Phase d\'automne', 'La reprise.', [
        "De la rentrée aux vacances de Noël, c'est le temps de la reprise et de la découverte : on forme les groupes, on retrouve les automatismes et on accueille les nouveaux.",
        "Les rencontres prennent la forme de plateaux et de matchs amicaux. Quand les soirées raccourcissent, une partie des séances peut passer en salle.",
      ], callout(`<strong class="text-bone">On peut s'inscrire en cours de phase.</strong> Les groupes loisir restent ouverts tant qu'il y a de la place.`, 'mt-6 max-w-md')),
      'lg:grid-cols-[1fr_1fr]', 'items-center'), { alt: true }),

    section('printemps', split(
      side('03 — Phase de printemps', 'Les beaux<br>jours.', [
        "De mars à juin, on joue davantage : les terrains sont secs, les journées s'allongent et le calendrier se remplit de tournois et de rencontres entre clubs voisins.",
        "La saison se termine par les fêtes et tournois de fin d'année, où toutes les catégories du club se retrouvent.",
      ], textLink('Voir le calendrier du club', 'index.html#agenda')),
      photo('loisir-printemps.jpg', 'Terrain de football ensoleillé avec une cage de but', { ratio: 'aspect-[4/3.4]', chip: 'Mars → juin', note: 'Tournois<br>&amp; fêtes du club.' }),
      'lg:grid-cols-[1fr_1fr]', 'items-center')),

    section('adultes', head('04 — Adultes &amp; vétérans', 'La passion,<br>sans limite d\'âge.',
      "Le loisir ne s'arrête pas à 18 ans. Deux groupes accueillent les adultes qui veulent continuer — ou commencer.") + `
    <div class="grid md:grid-cols-2 gap-5 lg:gap-8">
      <div class="std reveal" data-rv>
        <p class="chip text-blood mb-3">+ 35 ans</p>
        <h3 class="display text-3xl text-bone mb-3">Vétérans</h3>
        <p class="text-sm text-ash">Un groupe soudé, des matchs disputés et une troisième mi-temps qui compte autant que les deux premières. Avec un titre de Champion de l'Essonne au palmarès.</p>
      </div>
      <div class="std reveal" data-rv style="transition-delay:.08s">
        <p class="chip text-blood mb-3">Adultes</p>
        <h3 class="display text-3xl text-bone mb-3">Loisir adultes</h3>
        <p class="text-sm text-ash">Pour jouer entre amis ou entre collègues, sans obligation de résultat. Le groupe s'organise lui-même, dans la convivialité.</p>
      </div>
    </div>
    <p class="reveal text-sm text-ash mt-8" data-rv>Cotisation Loisir &amp; Vétérans : <strong class="text-bone">150 €</strong> la saison, licence et assurance comprises. ${textLink('Toutes les cotisations', 'engagement.html#cotisations')}</p>`,
      { alt: true }),

    cta({
      eyebrow: 'Nous rejoindre', title: 'On vous garde<br>une place ?',
      text: "Inscrivez-vous en ligne, ou écrivez-nous pour venir essayer une séance avant de vous décider.",
      note: `Envie de championnat ? ${textLink('Découvrir la compétition', 'competition.html')}`,
      buttons: [['S\'inscrire en ligne', 'inscription.html'], ['Venir essayer', 'essais.html']],
    }),
  ].join('\n'),
};

/* ============================== STAGES & ENTRAÎNEMENT ============================== */
const stages = {
  file: 'stages.html',
  title: 'Stages &amp; entraînement',
  hasToc: true,
  description: "Stages et entraînements du FC MNVDB : perfectionnement, stages d'été et stages des vacances scolaires.",
  body: [
    banner({
      here: 'Stages &amp; entraînement', word: 'Stage', small: true,
      eyebrow: 'En plus de la saison',
      title: 'Stages <span class="text-blood">&amp;</span><br>entraînement',
      lead: "Des séances en plus pour ceux qui veulent progresser, et des stages pendant les vacances pour vivre le football du matin au soir.",
      ctas: [['Voir les stages', '#ete'], ['Séances de perfectionnement', '#perfectionnement']],
      image: 'stages.jpg', alt: 'Terrain de football au crépuscule',
      caption: ['Stages du club', 'Été · Vacances scolaires<br>Perfectionnement'],
    }),
    toc([['Perfectionnement', 'perfectionnement'], ['Stages d\'été', 'ete'], ['Vacances scolaires', 'vacances'], ['Journée type', 'journee'], ['S\'inscrire', 'rejoindre']]),

    section('perfectionnement', split(
      side('01 — Perfectionnement', 'Le petit plus<br>qui fait la différence.', [
        "Les séances de perfectionnement s'adressent aux joueurs motivés qui veulent travailler un point précis : un geste, un poste, une faiblesse à gommer.",
        "Elles complètent les entraînements de l'équipe, sans les remplacer, et s'appuient sur le parcours de développement du club.",
      ], textLink('Voir le développement du joueur', 'developpement.html'), true),
      stds([
        ['En petits groupes', "Peu de joueurs par éducateur : plus de ballons touchés, plus de corrections individuelles."],
        ['Un travail par poste', "Défenseurs, milieux, attaquants et gardiens travaillent les situations qu'ils rencontrent en match."],
        ['Un thème par séance', "Jeu des deux pieds, finition, duels, première touche : un objectif clair à chaque fois."],
        ['Un retour au joueur', "L'éducateur indique ce qui progresse et ce qu'il reste à travailler à la maison ou à l'entraînement."],
      ])), { glow: 'bg-gold/15 -left-40 top-24' }),

    section('ete', split(
      photo('ecole-de-foot.jpg', 'Jeunes joueurs à l\'entraînement sur un terrain synthétique', { ratio: 'aspect-[4/3.4]', chip: 'Juillet', note: 'Le foot,<br>toute la journée.' }),
      side('02 — Stages d\'été', 'Les vacances,<br>ballon au pied.', [
        "Dès la fin de l'année scolaire, le club ouvre ses terrains pour des semaines de stage : du football le matin, des jeux et des tournois l'après-midi.",
        "Les groupes sont constitués par âge, pour que chacun joue avec des enfants de son gabarit et de son niveau. Les stages sont ouverts aux licenciés comme aux non-licenciés.",
      ], callout(`<strong class="text-bone">Dates et inscriptions</strong> — annoncées au printemps dans les actualités du club. ${textLink('Voir les actualités', 'actus.html')}`, 'mt-6 max-w-md')),
      'lg:grid-cols-[1fr_1fr]', 'items-center'), { alt: true }),

    section('vacances', split(
      side('03 — Vacances scolaires', 'Toussaint, hiver,<br>printemps.', [
        "Pendant les petites vacances, des stages de quelques jours permettent de garder le rythme et d'accueillir ceux qui veulent découvrir le club.",
        "Selon la météo, les séances se partagent entre le terrain synthétique et la salle.",
      ], `<div class="mt-6 max-w-md">
${poles([
        ['Oct.', 'Toussaint', 'Reprise des bases après les premières semaines de saison.'],
        ['Fév.', 'Hiver', 'Technique et jeu réduit, en partie en salle.'],
        ['Avril', 'Printemps', 'Préparation des tournois de fin de saison.'],
      ], 'w-16 sm:w-20')}
        </div>`),
      photo('stages-nuit.jpg', 'Cage de but sous un ciel de nuit', { ratio: 'aspect-[4/3.4]', chip: 'Petites vacances', note: 'Garder<br>le rythme.' }),
      'lg:grid-cols-[1fr_1fr]', 'items-center')),

    section('journee', head('04 — Journée type', 'Une journée<br>de stage.',
      "Un déroulé indicatif : les horaires précis sont communiqués avec chaque inscription.") +
      steps([
        ['Accueil', "Arrivée des joueurs, constitution des groupes, échauffement en jeu.", '9h'],
        ['Ateliers techniques', "Le thème du jour en ateliers tournants, par petits groupes d'âge.", '10h'],
        ['Pause déjeuner', "Repas tiré du sac, pris ensemble au club-house, puis temps calme.", '12h'],
        ['Jeux &amp; tournoi', "Défis, concours et matchs : on applique ce qui a été travaillé le matin.", '14h'],
      ]) + `
    <p class="reveal text-xs text-ash mt-5" data-rv>À prévoir : tenue de football complète, protège-tibias, gourde, vêtement de pluie et repas froid.</p>`,
      { alt: true }),

    cta({
      eyebrow: 'S\'inscrire', title: 'Réserver<br>une place',
      text: "Les places sont limitées pour garder de petits groupes. Écrivez-nous pour être prévenu de l'ouverture des inscriptions du prochain stage.",
      buttons: [['Être prévenu par mail', MAIL + '?subject=Stages%20du%20club'], ['Voir les actualités', 'actus.html']],
    }),
  ].join('\n'),
};

/* ============================== LE CLUB ============================== */
const tile = (name, kind, i) => `      <li class="std reveal flex flex-col justify-between min-h-[8.5rem]" data-rv style="transition-delay:${(i % 4 * .06).toFixed(2)}s">
        <span class="chip text-blood">${kind}</span>
        <span class="display text-2xl text-bone mt-4">${name}</span>
      </li>`;

const club = {
  file: 'club.html',
  title: 'Le Club',
  hasToc: true,
  description: "La vie du FC MNVDB : bureau et comité directeur, partenariat, partenaires, dons, questions fréquentes et contact.",
  body: [
    banner({
      here: 'Le Club', word: 'Club',
      eyebrow: 'Marcoussis · Nozay · La Ville-du-Bois',
      title: 'La vie<br><span class="text-blood">du club</span>',
      lead: "Une association de trois villes, portée par des bénévoles : qui la fait tourner, comment la soutenir et à qui s'adresser.",
      ctas: [['Le bureau', '#bureau'], ['Aide &amp; contact', '#aide']],
      image: 'club-tribune.jpg', alt: 'Rangées de sièges rouges dans une tribune de stade',
      caption: ['FC MNVDB', '650 licenciés<br>36 équipes'],
    }),
    toc([['Bureau', 'bureau'], ['Installations', 'installations'], ['Devenir partenaire', 'partenariat'], ['Nos partenaires', 'partenaires'], ['Faire un don', 'don'], ['Aide &amp; contact', 'aide']]),
`
<!-- ================= EN CHIFFRES ================= -->
<section id="chiffres" class="relative bg-coal border-b border-line">
  <div class="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-line">
    <div class="reveal py-10 lg:py-14 lg:px-8 border-line lg:border-r flex flex-col gap-2" data-rv>
      <span class="display text-5xl sm:text-6xl text-bone">2011</span>
      <span class="text-sm text-ash font-semibold">Année de fondation<br>Fusion de 2 clubs historiques</span>
    </div>
    <div class="reveal py-10 lg:py-14 lg:px-8 border-line lg:border-r flex flex-col gap-2" data-rv style="transition-delay:.08s">
      <span class="display text-5xl sm:text-6xl text-blood"><span data-count="650">0</span></span>
      <span class="text-sm text-ash font-semibold">Licenciés<br>Toutes catégories confondues</span>
    </div>
    <div class="reveal py-10 lg:py-14 lg:px-8 border-line lg:border-r flex flex-col gap-2" data-rv style="transition-delay:.16s">
      <span class="display text-5xl sm:text-6xl text-bone"><span data-count="36">0</span></span>
      <span class="text-sm text-ash font-semibold">Équipes engagées<br>Compétition &amp; loisir</span>
    </div>
    <div class="reveal py-10 lg:py-14 lg:px-8 flex flex-col gap-2" data-rv style="transition-delay:.24s">
      <span class="display text-5xl sm:text-6xl text-bone">U6<span class="text-blood">→</span>V</span>
      <span class="text-sm text-ash font-semibold">Des enfants aux vétérans<br>Filles &amp; garçons</span>
    </div>
  </div>
</section>`,

    section('bureau', split(
      side('01 — Bureau &amp; comité directeur', 'Des bénévoles<br>aux commandes.', [
        "Le FC MNVDB est une association : ses dirigeants sont élus par les adhérents en assemblée générale et donnent de leur temps bénévolement.",
        "Le bureau gère le quotidien ; le comité directeur, plus large, réunit les responsables de commissions et décide des grandes orientations.",
      ], textLink('Voir la direction et l\'encadrement', 'encadrement.html#direction'), true),
      `<div class="reveal" data-rv style="transition-delay:.1s">
${poles([
        ['01', 'Présidence', 'Représente le club auprès des trois communes, du District et de la Ligue, et anime le bureau.'],
        ['02', 'Secrétariat', 'Licences, inscriptions, relations avec les familles et les instances. Votre premier contact administratif.'],
        ['03', 'Trésorerie', 'Budget, cotisations, subventions et facilités de paiement, en toute confidentialité.'],
        ['04', 'Direction sportive', 'Projet de jeu, formation des éducateurs et cohérence d\'une catégorie à l\'autre.'],
        ['05', 'Commissions', 'Animations, partenariats, équipements, arbitrage : des équipes de bénévoles ouvertes à tous.'],
      ], 'w-14 sm:w-20')}
        <p class="text-sm text-ash mt-7">Envie de donner un coup de main ? <a href="${MAIL}?subject=Devenir%20b%C3%A9n%C3%A9vole" class="text-link">Devenir bénévole${ARROW}</a></p>
      </div>`, 'lg:grid-cols-[.8fr_1.2fr]') + `
    <div class="mt-16">
${links([
        ['Encadrement &amp; direction', 'La direction du club, nos standards et les responsables de catégorie.', 'encadrement.html'],
        ['Terrains &amp; installations', 'Le stade municipal, ses deux surfaces de jeu, les vestiaires et le club-house.', '#installations'],
        ['Notre histoire', 'Trois villes, un club : d\'où vient le FC MNVDB et ce qui le rassemble.', 'index.html#club'],
      ])}
    </div>`, { glow: 'bg-gold/15 -left-40 top-24' }),

    section('installations', head('02 — Terrains &amp; installations', 'Un vrai terrain,<br>une vraie maison.',
      "Le stade municipal de la Ville-du-Bois accueille entraînements et matchs toute la saison, à deux pas de Marcoussis et Nozay.") + `
    <div class="grid lg:grid-cols-[1.1fr_1fr] gap-6">
      ${photo('installations.jpg', 'Coin de terrain synthétique avec ses lignes blanches', { ratio: 'aspect-[16/10]', chip: 'Terrain principal', note: 'Stade municipal<br>La Ville-du-Bois' })}
      <div class="grid sm:grid-cols-2 gap-4 content-start">
        <div class="std reveal" data-rv style="transition-delay:.06s">
          <div class="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-rust to-[#2A0E12]">${pic('terrain-aerien.jpg', 'Terrain de football vu du ciel')}</div>
          <p class="font-bold text-bone text-sm mb-1">Terrain gazon &amp; synthétique</p>
          <p class="text-xs text-ash leading-relaxed">Deux surfaces de jeu homologuées, éclairées pour les entraînements du soir.</p>
        </div>
        <div class="std reveal" data-rv style="transition-delay:.10s">
          <div class="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-rust to-[#2A0E12]">${pic('clubhouse.jpg', 'Club-house d\'un club de football amateur')}</div>
          <p class="font-bold text-bone text-sm mb-1">Vestiaires &amp; club-house</p>
          <p class="text-xs text-ash leading-relaxed">Vestiaires joueurs et arbitres, buvette associative les jours de match.</p>
        </div>
        <div class="std reveal" data-rv style="transition-delay:.14s">
          <div class="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-rust to-[#2A0E12]">${pic('stages.jpg', 'Abords d\'un terrain de football')}</div>
          <p class="font-bold text-bone text-sm mb-1">Parking &amp; accès</p>
          <p class="text-xs text-ash leading-relaxed">Parking gratuit sur place, accès de plain-pied pour les personnes à mobilité réduite.</p>
        </div>
        <div class="std reveal" data-rv style="transition-delay:.18s">
          <div class="relative aspect-[16/9] rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-rust to-[#2A0E12]">${pic('loisir-printemps.jpg', 'Terrain de football ensoleillé')}</div>
          <p class="font-bold text-bone text-sm mb-1">78 Route de Nozay</p>
          <p class="text-xs text-ash leading-relaxed">91620 La Ville-du-Bois — à 5 min de Marcoussis et de Nozay.</p>
        </div>
      </div>
    </div>`, { alt: true, glow: 'bg-rust/20 -left-40 top-10' }),

    section('partenariat', head('03 — Devenir partenaire', 'Associez votre nom<br>à nos couleurs.',
      "650 licenciés, leurs familles et trois communes : soutenir le club, c'est être vu chaque semaine par tout un territoire.") +
      stds([
        ['Supporter', "Votre logo sur le site et les réseaux du club, et une présence lors de nos événements.", 'Visibilité'],
        ['Maillot', "Votre marque sur le jeu de maillots d'une catégorie, portée chaque week-end pendant la saison.", 'Équipement'],
        ['Stade', "Un panneau au bord du terrain et un événement à vos couleurs dans la saison.", 'Terrain'],
      ], { cols: 'md:grid-cols-3', stagger: false }) + `
    <div class="reveal flex flex-wrap items-center gap-x-8 gap-y-4 mt-10" data-rv>
      <a href="${MAIL}?subject=Devenir%20partenaire%20du%20FC%20MNVDB" class="btn btn-primary px-7 py-4 rounded-full text-sm">Recevoir le dossier de partenariat${ARROW}</a>
      <p class="text-sm text-ash max-w-md">Les formules s'adaptent à la taille de votre entreprise : artisans, commerçants et grandes enseignes sont les bienvenus.</p>
    </div>`, { alt: true }),

    section('partenaires', head('04 — Nos partenaires', 'Ils font vivre<br>le club.',
      "Le club existe grâce au soutien de ses communes et à son affiliation aux instances du football.") + `
    <ul class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
${[['Marcoussis', 'Commune'], ['Nozay', 'Commune'], ['La Ville-du-Bois', 'Commune'], ['District de l\'Essonne', 'Instance'], ['Ligue Paris Île-de-France', 'Instance'], ['FFF', 'Fédération']].map(([n, k], i) => tile(n, k, i)).join('\n')}
      <li class="reveal col-span-2" data-rv style="transition-delay:.12s">
        <a href="#partenariat" class="linkcard in h-full min-h-[8.5rem] justify-between border-dashed">
          <span class="chip text-ash">Emplacement disponible</span>
          <span class="flex items-center justify-between gap-3"><span class="display text-2xl text-bone">Votre entreprise ici</span>${ARROW}</span>
        </a>
      </li>
    </ul>`),

    section('don', split(
      side('05 — Faire un don', 'Un coup de pouce<br>qui compte.', [
        "Vos dons financent l'équipement, les déplacements des équipes jeunes et l'entretien de nos installations. Ils alimentent aussi le fonds de solidarité du club.",
        "Chaque don, quel que soit son montant, est affecté aux jeunes du club.",
      ], `<div class="flex flex-wrap gap-3 mt-7">
          <a href="${MAIL}?subject=Faire%20un%20don%20au%20FC%20MNVDB" class="btn btn-primary px-7 py-4 rounded-full text-sm">Proposer un don${ARROW}</a>
          <a href="index.html#solidarite" class="btn btn-ghost px-7 py-4 rounded-full text-sm">Accès &amp; solidarité</a>
        </div>`),
      `<div class="space-y-5">
        ${callout(`<strong class="text-bone">Le fonds de solidarité.</strong> Aucune famille ne doit renoncer au club pour des raisons financières : les demandes sont étudiées en toute confidentialité par le bureau.`)}
        ${callout(`<strong class="text-bone">Don en nature.</strong> Ballons, chasubles, matériel d'entraînement ou mise à disposition d'un véhicule : dites-nous ce que vous pouvez proposer.`)}
        ${callout(`<strong class="text-bone">Reçu fiscal.</strong> Renseignez-vous auprès de la trésorerie : elle vous indiquera si votre don ouvre droit à une réduction d'impôt.`)}
      </div>`, 'lg:grid-cols-[1fr_1fr]'), { alt: true }),

    section('aide', split(
      side('06 — Aide &amp; contact', 'Une question ?', [
        "Les réponses aux questions que l'on nous pose le plus souvent. Si la vôtre n'y figure pas, écrivez-nous : le secrétariat répond du lundi au samedi.",
      ], `<address class="not-italic mt-7 space-y-4 text-sm text-ash max-w-md">
          <p><span class="block chip text-blood mb-1">Stade municipal</span><a class="text-link" href="https://maps.google.com/?q=78+Route+de+Nozay+91620+La+Ville-du-Bois" target="_blank" rel="noopener">78 Route de Nozay, 91620 La Ville-du-Bois</a></p>
          <p><span class="block chip text-blood mb-1">Email</span><a class="text-link" href="${MAIL}">fc.mnvdb@free.fr</a></p>
          <p><span class="block chip text-blood mb-1">Secrétariat</span><span class="text-bone font-semibold">Lun–Ven 10h–17h · Sam 10h–12h</span></p>
        </address>`, true),
      faq([
        ['Comment inscrire mon enfant ?', `L'inscription se fait en ligne, en quelques étapes, avec paiement de la cotisation. ${textLink('Ouvrir l\'inscription en ligne', 'inscription.html')}`],
        ['Peut-on essayer avant de s\'inscrire ?', `Oui : deux à trois séances d'essai gratuites, sans engagement. ${textLink('Essais &amp; détection', 'essais.html')}`],
        ['Combien coûte une saison ?', `De 140 € à 190 € selon la catégorie, licence, assurance et équipement compris. ${textLink('Voir les cotisations', 'engagement.html#cotisations')}`],
        ['Où trouver les convocations et le planning ?', `Dans l'Espace Club, après connexion : chaque licencié y retrouve ses entraînements, ses convocations et les messages de son éducateur. ${textLink('Ouvrir l\'Espace Club', 'espace.html')}`],
        ['Où ont lieu les entraînements ?', `Au stade municipal, 78 Route de Nozay à La Ville-du-Bois, à cinq minutes de Marcoussis et de Nozay. ${textLink('Terrains &amp; installations', '#installations')}`],
        ['Comment devenir bénévole ou éducateur ?', `Écrivez-nous : le club forme ses éducateurs bénévoles et accueille toutes les bonnes volontés. <a class="text-link" href="${MAIL}?subject=Devenir%20b%C3%A9n%C3%A9vole">Écrire au club${ARROW}</a>`],
      ]), 'lg:grid-cols-[.8fr_1.2fr]')),

    cta({
      id: 'boutique', eyebrow: 'Aux couleurs du club', title: 'La boutique<br>du FC MNVDB',
      text: "Maillots, survêtements et accessoires : portez les couleurs du club au stade comme en ville.",
      buttons: [['Ouvrir la boutique', 'boutique.html'], ['S\'inscrire au club', 'inscription.html']],
    }),
  ].join('\n'),
};

export default [loisir, stages, club];
