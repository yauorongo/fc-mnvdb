// Menu « Compétition » — page d'ensemble, essais, football masculin, football féminin.
// Dates, formats et niveaux d'engagement : contenus d'attente à valider par le club.
import { banner, toc, section, head, side, split, stds, poles, photoCard, photo, band, feature, links, steps, callout, table, cta, textLink } from './shell.mjs';

const COMP = [['Compétition', 'competition.html']];
const MAIL_ESSAI = 'mailto:fc.mnvdb@free.fr?subject=Demande%20d%27essai';

/* ============================== COMPÉTITION ============================== */
const competition = {
  file: 'competition.html',
  title: 'Compétition',
  description: "Le football de compétition au FC MNVDB : équipes masculines et féminines, essais, encadrement, engagement et cotisations.",
  body: [
    banner({
      here: 'Compétition', word: 'Match',
      eyebrow: 'Le football de compétition',
      title: 'Jouer en<br><span class="text-blood">compétition</span>',
      lead: "Des U10 aux Séniors, nos équipes engagées en championnat s'entraînent chaque semaine et défendent les couleurs des trois villes le week-end.",
      ctas: [['Demander un essai', 'essais.html'], ['Engagement &amp; cotisations', 'engagement.html']],
      image: 'competition.jpg', alt: 'Ligne blanche tracée sur la pelouse d\'un terrain de football',
      caption: ['Saison 2026/27', 'U10 → Séniors<br>District de l\'Essonne'],
    }),

    section('projet', split(
      side('01 — Le projet sportif', 'Un cadre exigeant,<br>jamais élitiste.', [
        "La compétition, au FC MNVDB, c'est d'abord un engagement : être présent aux entraînements, respecter le groupe et vouloir progresser. Le niveau vient ensuite, avec le travail.",
        "Chaque catégorie suit le même projet de jeu et s'appuie sur des éducateurs formés. Les groupes sont constitués en début de saison, puis ajustés au fil des mois pour que chacun joue à sa juste place.",
      ], `<dl class="grid grid-cols-3 gap-4 mt-8 max-w-md">
          <div class="border-t-2 border-blood pt-3"><dt class="chip text-ash">Équipes</dt><dd class="display text-4xl text-bone mt-1">36</dd></div>
          <div class="border-t-2 border-blood pt-3"><dt class="chip text-ash">Licenciés</dt><dd class="display text-4xl text-bone mt-1">650</dd></div>
          <div class="border-t-2 border-blood pt-3"><dt class="chip text-ash">Séniors</dt><dd class="display text-4xl text-bone mt-1">D1</dd></div>
        </dl>`),
      photo('soir.jpg', 'Match de football disputé en soirée sous les projecteurs', { ratio: 'aspect-[4/3.4]', chip: 'Soir de match', note: 'Trois villes,<br>un seul maillot.' }),
      'lg:grid-cols-[1fr_1fr]', 'items-center'), { glow: 'bg-gold/15 -left-40 top-24' }),

    section('filieres', head('02 — Deux filières', 'Masculin ou féminin,<br>le même parcours.',
      "Les mêmes éducateurs, les mêmes installations et la même exigence : seul le calendrier change.") + `
    <div class="grid md:grid-cols-2 gap-6 lg:gap-8">
${photoCard({
        image: 'garcons.jpg', alt: 'Joueur frappant un corner lors d\'un match de football masculin', chip: 'U10 → Vétérans',
        eyebrow: 'Filière masculine', title: 'Football masculin',
        text: "Du foot à 8 au foot à 11, puis les Séniors en D1 du District de l'Essonne. Un parcours continu, catégorie après catégorie.",
        tags: ['Foot à 8', 'Foot à 11', 'Séniors D1', 'Vétérans'], link: ['Découvrir le football masculin', 'garcons.html'],
      }, 0, 'aspect-[16/10]')}
${photoCard({
        image: 'feminines.jpg', alt: 'Joueuses en action lors d\'un match de football féminin', chip: 'Ouvert aux débutantes',
        eyebrow: 'Filière féminine', title: 'Football féminin',
        text: "Une section en plein essor, avec des équipes 100 % féminines et des créneaux dédiés, de la découverte à la compétition.",
        tags: ['Équipes féminines', 'Foot à 11', 'Futsal'], link: ['Découvrir le football féminin', 'feminines.html'],
      }, 1, 'aspect-[16/10]')}
    </div>`, { alt: true }),

    section('equipes', head('03 — Nos équipes', 'Une place pour<br>chaque joueur.',
      "Filles et garçons, en compétition ou pour le plaisir : nos 36 équipes couvrent toutes les catégories d'âge et toutes les envies.") + `
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
${[
      { image: 'equipe-ecole.jpg', alt: 'Jeunes joueurs à l\'entraînement sur un terrain synthétique', chip: 'U6 → U13', eyebrow: 'École de foot', title: 'École de Foot',
        text: 'Le premier ballon, le goût du jeu et les fondamentaux, dans la bonne humeur.', tags: ['≈ 180 joueurs', 'Éducateurs FFF'], link: ['Le football masculin', 'garcons.html'] },
      { image: 'equipe-jeunes.jpg', alt: 'Jeune joueuse courant vers le ballon pendant un match', chip: 'U14 → U18', eyebrow: 'Formation', title: 'Les Jeunes',
        text: 'La formation au cœur du projet : progresser, s\'affirmer, prendre du plaisir.', tags: ['≈ 150 joueurs', '2 entraînements / sem.'], link: ['Le parcours de développement', 'developpement.html'] },
      { image: 'equipe-seniors.jpg', alt: 'Match de football masculin amateur', chip: 'Séniors D1', eyebrow: 'Équipes fanions', title: 'Séniors',
        text: 'Nos équipes fanions qui portent haut les couleurs du club chaque week-end.', tags: ['D1 Essonne', 'Masculin &amp; féminin'], link: ['Calendrier &amp; résultats', 'index.html#agenda'] },
      { image: 'equipe-feminines.jpg', alt: 'Match de football féminin', chip: 'Depuis 2020', eyebrow: 'Section féminine', title: 'Féminines',
        text: 'Une section en plein essor, ouverte à toutes, de la découverte à la compétition.', tags: ['Dès 5 ans', 'Foot à 11 &amp; futsal'], link: ['Le football féminin', 'feminines.html'] },
      { image: 'equipe-futsal.jpg', alt: 'Action devant le but lors d\'un match de futsal', chip: 'Indoor', eyebrow: 'En salle', title: 'Futsal',
        text: 'Le football en salle, rapide et technique, pour se faire plaisir toute l\'année.', tags: ['Saison hiver', 'Tous niveaux'], link: ['Le foot loisir', 'loisir.html'] },
      { image: 'equipe-veterans.jpg', alt: 'Partie de football en fin de journée', chip: '+35 · Loisir', eyebrow: 'Foot plaisir', title: 'Vétérans &amp; Loisir',
        text: 'La passion sans limite d\'âge — et un titre de Champion de l\'Essonne au palmarès.', tags: ['Champions Essonne +35', 'Convivialité'], link: ['Découvrir le loisir', 'loisir.html'] },
    ].map((c, i) => photoCard(c, i % 3)).join('\n')}
    </div>`),

    section('encadrement', head('04 — Encadrement', 'Des éducateurs formés,<br>une même ligne.') + feature({
      image: 'huddle.jpg', alt: 'Regroupement d\'une équipe autour de son éducateur', chip: 'Avant le match',
      eyebrow: 'Encadrement &amp; direction', title: 'Qui encadre votre enfant ?',
      text: "Chaque catégorie est confiée à un éducateur diplômé ou en formation, coordonné par un responsable de tranche d'âge. Découvrez la direction du club et les standards que chaque encadrant s'engage à tenir.",
      points: [['Diplômes fédéraux', 'Ou formation en cours'], ['Un référent par âge', 'Premier contact des familles'], ['Cadre sûr', 'Licence &amp; honorabilité']],
      link: ['Voir l\'encadrement &amp; la direction', 'encadrement.html'],
    })),

    section('pratique', head('05 — En pratique', 'Tout savoir<br>avant de signer.') + links([
      ['Essais &amp; détection', 'Quand et comment venir s\'entraîner avec le groupe avant de s\'engager.', 'essais.html'],
      ['Engagement &amp; cotisations', 'Le rythme de la saison, ce que comprend la cotisation, les aides possibles.', 'engagement.html'],
      ['Développement du joueur', 'Ce que l\'on travaille à chaque âge, et comment on suit les progrès.', 'developpement.html'],
      ['Gardiens de but', 'Un poste à part, avec une séance spécifique chaque semaine.', 'gardiens.html'],
      ['Parcours &amp; orientation', 'Sections sportives, détections, arbitrage : y voir clair pour la suite.', 'parcours.html'],
      ['Calendrier &amp; résultats', 'Les matchs du mois, les résultats et le classement des Séniors.', 'index.html#agenda'],
    ]), { alt: true }),

    cta({
      eyebrow: 'Nous rejoindre', title: 'Prêt à porter<br>le maillot ?',
      text: "Le plus simple est de venir essayer : deux ou trois séances avec le groupe, puis un échange avec l'éducateur sur l'équipe la plus adaptée.",
      note: `Envie de jouer sans la contrainte du championnat ? ${textLink('Découvrir le foot loisir', 'loisir.html#ados')}`,
      buttons: [['Demander un essai', 'essais.html'], ['S\'inscrire en ligne', 'inscription.html'], ['Poser une question', 'club.html#aide']],
    }),
  ].join('\n'),
};

/* ============================== ESSAIS & DÉTECTION ============================== */
const essais = {
  file: 'essais.html',
  title: 'Essais &amp; détection',
  hasToc: true,
  description: "Séances d'essai gratuites et sans engagement au FC MNVDB : quand venir, comment ça se passe, qui contacter.",
  body: [
    banner({
      crumbs: COMP, here: 'Essais &amp; détection', word: 'Essai',
      eyebrow: 'Avant de s\'engager',
      title: 'Essais<br><span class="text-blood">&amp;</span> détection',
      lead: "Venir s'entraîner avec le groupe avant de signer : c'est gratuit, sans obligation, et c'est la meilleure façon de trouver l'équipe qui vous correspond.",
      ctas: [['Comment ça se passe', '#etapes'], ['Demander un essai', MAIL_ESSAI]],
      image: 'essais.jpg', alt: 'Panneau lumineux de remplacement tenu au bord du terrain',
      caption: ['Séances d\'essai', 'Gratuites<br>Sans engagement'],
    }),
    toc([['Quand venir', 'quand'], ['Les étapes', 'etapes'], ['À prévoir', 'a-prevoir'], ['Nous écrire', 'rejoindre']]),

    section('quand', head('01 — Quand venir', 'Trois portes<br>d\'entrée.',
      "Les équipes compétition (U13 et plus) ouvrent leurs séances avant chaque rentrée sportive. Mais un groupe n'est jamais figé : on peut nous rejoindre toute l'année.") +
      stds([
        ['Détections de fin de saison', "Avant l'été, chaque catégorie accueille de nouveaux joueurs sur ses entraînements. C'est à ce moment que se dessinent les groupes de la saison suivante.", 'Mai – juin'],
        ['Arrivée en cours de saison', "Changement de club, reprise après une pause, envie de retrouver un groupe : selon les places dans la catégorie, un essai s'organise à tout moment.", 'Sept. – avril'],
        ['Nouvel arrivant ou débutant', "Vous emménagez dans l'une de nos trois villes, ou votre enfant n'a jamais joué en club ? Écrivez-nous, nous trouvons le créneau adapté — en compétition ou en loisir.", 'Toute l\'année'],
      ], { cols: 'md:grid-cols-3', stagger: false }) + `
    <p class="reveal text-sm text-ash mt-8" data-rv>Les dates précises sont annoncées dans les actualités du club. ${textLink('Voir les actualités', 'actus.html')}</p>`,
      { glow: 'bg-gold/15 -right-40 top-10' }),

    section('etapes', head('02 — Les étapes', 'De la prise de contact<br>à la licence.',
      "Les joueurs sont observés sur plusieurs séances par les éducateurs de la catégorie, qui échangent ensuite avec la famille sur l'orientation la plus adaptée.") +
      steps([
        ['Prise de contact', "Par mail, en précisant l'âge du joueur et la catégorie souhaitée."],
        ['Séances d\'observation', "Deux à trois entraînements avec le groupe concerné."],
        ['Retour de l\'éducateur', "Un échange avec la famille sur l'équipe la plus adaptée : compétition, loisir ou futsal."],
        ['Inscription', "Dossier à compléter en ligne, licence FFF à l'appui."],
      ]), { alt: true }),

    section('a-prevoir', split(
      side('03 — À prévoir', 'Le jour<br>de l\'essai.', [
        "Venez comme pour un entraînement normal, avec un peu d'avance pour rencontrer l'éducateur avant le début de la séance.",
        "Aucun niveau minimum n'est demandé : on regarde l'envie, l'attitude dans le groupe et la marge de progression, pas seulement le geste technique.",
      ], callout(`<strong class="text-bone">Pour les mineurs</strong> — un parent ou responsable accompagne le joueur à la première séance et laisse ses coordonnées à l'éducateur.`, 'mt-6 max-w-md')),
      `<div class="reveal" data-rv style="transition-delay:.1s">
${poles([
        ['Tenue', 'Une tenue de sport', 'Short, chaussettes hautes et maillot neutre. Le club prête une chasuble.'],
        ['Pieds', 'Chaussures adaptées', 'Crampons moulés pour le gazon ou le synthétique, et des protège-tibias.'],
        ['Eau', 'Une gourde', 'Marquée au nom du joueur, remplie avant la séance.'],
        ['Infos', 'Le parcours du joueur', 'Dernier club, poste préféré, années de pratique : cela aide l\'éducateur à situer le joueur.'],
      ], 'w-20 sm:w-28')}
      </div>`, 'lg:grid-cols-[.8fr_1.2fr]')),

    section('filieres', head('04 — Choisir sa filière', 'Où allez-vous jouer ?') + links([
      ['Football masculin', 'Les niveaux de pratique et le détail des catégories, des U10 aux Vétérans.', 'garcons.html'],
      ['Football féminin', 'Les équipes féminines, les créneaux dédiés et l\'accueil des débutantes.', 'feminines.html'],
      ['Foot loisir', 'Jouer pour le plaisir, sans classement, des ados aux adultes.', 'loisir.html'],
    ]), { alt: true }),

    cta({
      eyebrow: 'Nous écrire', title: 'Demander<br>une séance d\'essai',
      text: "Indiquez le nom et l'année de naissance du joueur, son poste et son dernier club s'il en a un. Le responsable de la catégorie vous répond avec le prochain créneau disponible.",
      note: 'Adresse du club : <a class="text-link" href="mailto:fc.mnvdb@free.fr">fc.mnvdb@free.fr</a>',
      buttons: [['Écrire au club', MAIL_ESSAI], ['Engagement &amp; cotisations', 'engagement.html']],
    }),
  ].join('\n'),
};

/* ============================== FOOTBALL MASCULIN ============================== */
const CATEGORIES_M = [
  ['U6 – U7', '2020 – 2021', 'Foot à 4', 'Plateaux du samedi, sans classement'],
  ['U8 – U9', '2018 – 2019', 'Foot à 5', 'Plateaux du samedi, sans classement'],
  ['U10 – U11', '2016 – 2017', 'Foot à 8', 'Plateaux et rencontres du District'],
  ['U12 – U13', '2014 – 2015', 'Foot à 8', 'Critérium du District'],
  ['U14 – U15', '2012 – 2013', 'Foot à 11', 'Championnat du District'],
  ['U16 – U18', '2009 – 2011', 'Foot à 11', 'Championnat du District'],
  ['Séniors', '2008 et avant', 'Foot à 11', 'D1 — District de l\'Essonne'],
  ['Vétérans', '+ 35 ans', 'Foot à 11', 'Championnat vétérans'],
];

const garcons = {
  file: 'garcons.html',
  title: 'Football masculin',
  hasToc: true,
  description: "Football masculin au FC MNVDB : foot à 8, foot à 11, Séniors D1 et Vétérans. Niveaux de pratique et catégories par année de naissance.",
  body: [
    banner({
      crumbs: COMP, here: 'Football masculin', word: 'Onze',
      eyebrow: 'Filière masculine',
      title: 'Football<br><span class="text-blood">masculin</span>',
      lead: "Du foot à 8 aux Séniors de D1, un parcours continu pour progresser dans le même club, avec les mêmes principes de jeu d'une catégorie à l'autre.",
      ctas: [['Voir les catégories', '#categories'], ['Demander un essai', 'essais.html']],
      image: 'garcons.jpg', alt: 'Joueur frappant un corner lors d\'un match de football masculin',
      caption: ['U10 → Vétérans', 'Foot à 8 · Foot à 11<br>Séniors D1'],
    }),
    toc([['Les niveaux', 'niveaux'], ['Accompagnement', 'accompagnement'], ['Catégories', 'categories'], ['Nous rejoindre', 'rejoindre']]),

    section('niveaux', head('01 — Les niveaux de pratique', 'Quatre étapes,<br>un fil conducteur.',
      "On ne brûle pas les étapes : le format de jeu grandit avec le joueur, et l'exigence monte avec l'âge.") +
      stds([
        ['Foot à 8', "Les bases techniques et les premiers repères collectifs. Du temps de jeu pour tous, des postes que l'on fait tourner.", 'U10 – U13'],
        ['Foot à 11', "Le grand terrain, le championnat et le travail tactique. Deux à trois séances par semaine selon la catégorie.", 'U14 – U18'],
        ['Séniors', "Les équipes fanions du club, engagées en D1 du District de l'Essonne, qui portent nos couleurs chaque week-end.", 'D1 District'],
        ['Vétérans', "La passion sans limite d'âge — avec un titre de Champion de l'Essonne au palmarès.", '+ 35 ans'],
      ], { cols: 'sm:grid-cols-2 lg:grid-cols-4', stagger: false }), { glow: 'bg-gold/15 -left-40 top-24' }),

    band('huddle-hommes.jpg', 'Regroupement d\'une équipe masculine avant le coup d\'envoi', '« Le même maillot,<br>des U10 aux Séniors. »', 'Un parcours continu dans les trois villes'),

    section('accompagnement', head('02 — Accompagnement', 'Ce qui fait<br>progresser.',
      "Autour des entraînements collectifs, le club propose un suivi et des séances spécifiques accessibles à toutes les catégories.") + links([
      ['Développement du joueur', 'Les objectifs de chaque tranche d\'âge et les quatre piliers du travail.', 'developpement.html'],
      ['Gardiens de but', 'Une séance hebdomadaire dédiée, par petits groupes d\'âge.', 'gardiens.html'],
      ['Parcours &amp; orientation', 'Sections sportives, détections, arbitrage, formation d\'éducateur.', 'parcours.html'],
    ]), { alt: true }),

    section('categories', head('03 — Équipes &amp; catégories', 'Trouver<br>sa catégorie.',
      "La catégorie dépend de l'année de naissance. L'école de foot (U6 à U9) est mixte ; à partir des U10, les groupes sont constitués par niveau.") +
      table(['Catégorie', 'Année de naissance', 'Format', 'Compétition'], CATEGORIES_M) + `
    <p class="reveal text-xs text-ash mt-5" data-rv>Années de naissance pour la saison 2026/27. Formats et niveaux d'engagement donnés à titre indicatif, confirmés par le club en début de saison.</p>
    <p class="reveal text-sm text-ash mt-6" data-rv>Qui encadre chaque tranche d'âge ? ${textLink('Voir l\'encadrement &amp; la direction', 'encadrement.html#poles')}</p>`),

    cta({
      eyebrow: 'Nous rejoindre', title: 'Une place<br>dans le groupe ?',
      text: "Écrivez-nous avec l'année de naissance du joueur : le responsable de la catégorie vous propose un créneau d'essai.",
      buttons: [['Demander un essai', 'essais.html'], ['Engagement &amp; cotisations', 'engagement.html'], ['Football féminin', 'feminines.html']],
    }),
  ].join('\n'),
};

/* ============================== FOOTBALL FÉMININ ============================== */
const feminines = {
  file: 'feminines.html',
  title: 'Football féminin',
  hasToc: true,
  description: "Football féminin au FC MNVDB : équipes 100 % féminines, créneaux dédiés, foot à 11 et futsal, débutantes bienvenues.",
  body: [
    banner({
      crumbs: COMP, here: 'Football féminin', word: 'Elles',
      eyebrow: 'Filière féminine',
      title: 'Football<br><span class="text-blood">féminin</span>',
      lead: "Une section en plein essor, ouverte à toutes : des équipes 100 % féminines, des créneaux dédiés et une porte toujours ouverte aux débutantes.",
      ctas: [['Découvrir la section', '#section'], ['Demander un essai', 'essais.html']],
      image: 'feminines.jpg', alt: 'Joueuses en action lors d\'un match de football féminin',
      caption: ['Section féminine', 'Foot à 11 &amp; futsal<br>Débutantes bienvenues'],
    }),
    toc([['La section', 'section'], ['Par âge', 'ages'], ['Le pôle féminin', 'pole'], ['Nous rejoindre', 'rejoindre']]),

    section('section', split(
      side('01 — La section', 'Toutes<br>sur le terrain.', [
        "Jouer entre filles change tout : on ose davantage, on prend plus de ballons, on progresse plus vite. C'est pour cela que le club a construit une filière à part entière.",
        "La section s'appuie sur les mêmes éducateurs, les mêmes terrains et le même projet de jeu que le reste du club.",
      ], textLink('Engagement &amp; cotisations', 'engagement.html'), true),
      stds([
        ['Des équipes 100 % féminines', "Des groupes constitués par tranche d'âge, avec leurs propres créneaux d'entraînement."],
        ['Débutantes bienvenues', "Aucune expérience demandée : on peut commencer le football à 8, 14 ou 30 ans."],
        ['Foot à 11 &amp; futsal', "Le grand terrain le week-end, la salle pour la technique et la vitesse de jeu."],
        ['Des passerelles', "Les plus jeunes peuvent jouer en mixité à l'école de foot, puis rejoindre un groupe féminin."],
      ])), { glow: 'bg-gold/15 -left-40 top-24' }),

    band('huddle-femmes.jpg', 'Regroupement d\'une équipe féminine avant le coup d\'envoi', '« On vient pour essayer.<br>On reste pour l\'équipe. »', 'La section féminine du FC MNVDB'),

    section('ages', split(
      side('02 — Par âge', 'Une équipe<br>à chaque âge.', [
        "L'organisation des groupes dépend des effectifs de la saison : elle est précisée à la rentrée par la responsable du pôle féminin.",
      ]),
      `<div class="reveal" data-rv style="transition-delay:.1s">
${poles([
        ['U6–U11', 'École de foot', 'Découverte et motricité, en mixité ou en groupe féminin selon les effectifs.'],
        ['U12–U15', 'Préformation', 'Les bases techniques et les premiers repères collectifs, en effectif réduit.'],
        ['U16–U18', 'Formation', 'Le passage au grand terrain et les premières rencontres de championnat.'],
        ['Séniors', 'Séniors féminines', 'Foot à 11 le week-end, futsal en complément, pour toutes celles qui veulent jouer.'],
      ])}
        <p class="text-xs text-ash mt-6">Tranches d'âge indicatives pour la saison 2026/27, à confirmer par le club.</p>
      </div>`, 'lg:grid-cols-[.8fr_1.2fr]'), { alt: true }),

    section('pole', head('03 — Le pôle féminin', 'Une responsable<br>dédiée.') + feature({
      image: 'feminines-2.jpg', alt: 'Joueuses disputant un match de football féminin', chip: 'Pôle féminin',
      eyebrow: 'Encadrement', title: 'Un interlocuteur pour les familles',
      text: "Le pôle féminin a sa propre responsable : elle coordonne les éducateurs, organise les passerelles entre catégories et reste le premier contact des joueuses et de leurs parents.",
      points: [['Créneaux dédiés', 'Dans les trois villes'], ['Passerelles', 'Entre les catégories'], ['Accueil', 'Tout au long de l\'année']],
      link: ['Voir l\'encadrement &amp; la direction', 'encadrement.html#direction'],
    })),

    cta({
      eyebrow: 'Nous rejoindre', title: 'Envie<br>d\'essayer ?',
      text: "Une séance suffit pour se faire une idée. Écrivez-nous avec l'âge de la joueuse : nous vous indiquons le groupe et le prochain entraînement.",
      buttons: [['Demander un essai', 'essais.html'], ['S\'inscrire en ligne', 'inscription.html'], ['Football masculin', 'garcons.html']],
    }),
  ].join('\n'),
};

export default [competition, essais, garcons, feminines];
