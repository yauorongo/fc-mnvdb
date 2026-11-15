// Menu « Compétition » (suite) — engagement & cotisations, développement du joueur, gardiens, parcours & orientation.
// Rythmes, contenus de séance et dispositifs d'aide : contenus d'attente à valider par le club.
import { banner, toc, section, head, side, split, stds, poles, photo, band, feature, links, steps, callout, table, cta, textLink } from './shell.mjs';

const COMP = [['Compétition', 'competition.html']];

/* ============================== ENGAGEMENT & COTISATIONS ============================== */
const engagement = {
  file: 'engagement.html',
  title: 'Engagement &amp; cotisations',
  hasToc: true,
  description: "S'engager au FC MNVDB : le rythme de la saison, le détail des cotisations par catégorie, ce qui est compris et les aides possibles.",
  body: [
    banner({
      crumbs: COMP, here: 'Engagement &amp; cotisations', word: 'Saison', small: true,
      eyebrow: 'Avant de signer',
      title: 'Engagement<br><span class="text-blood">&amp;</span> cotisations',
      lead: "Mieux vaut savoir à quoi l'on s'engage : le rythme de la saison, ce que comprend la cotisation et les aides possibles pour que le budget ne soit jamais un frein.",
      ctas: [['Voir les cotisations', '#cotisations'], ['Le rythme de la saison', '#rythme']],
      image: 'engagement.jpg', alt: 'Angle d\'un terrain synthétique et ses lignes blanches',
      caption: ['Saison 2026/27', 'Une cotisation<br>tout compris'],
    }),
    toc([['Ce que vous rejoignez', 'famille'], ['Le rythme', 'rythme'], ['Cotisations', 'cotisations'], ['Frais &amp; aides', 'frais'], ['S\'inscrire', 'rejoindre']]),

    section('famille', split(
      side('01 — Ce que votre famille rejoint', 'Plus qu\'une<br>licence.', [
        "Prendre une licence au FC MNVDB, c'est entrer dans une association de trois villes, portée par des bénévoles. Le club donne un cadre ; il compte en retour sur la régularité des joueurs et la bienveillance des parents au bord du terrain.",
      ], textLink('Découvrir l\'encadrement', 'encadrement.html'), true),
      stds([
        ['Un club associatif', "Un bureau bénévole élu, des éducateurs formés et des parents qui donnent un coup de main quand ils le peuvent."],
        ['Un éducateur référent', "Chaque groupe a son éducateur, et chaque tranche d'âge son responsable : vous savez toujours à qui parler."],
        ['Des séances préparées', "Un projet de jeu commun à tout le club et des contenus adaptés à l'âge des joueurs."],
        ['Une saison complète', "De la reprise de fin d'été aux tournois de juin, avec les plateaux, les matchs et la vie du club."],
      ])), { glow: 'bg-gold/15 -left-40 top-24' }),

    section('rythme', head('02 — Le rythme de la saison', 'Une semaine<br>au club.',
      "L'engagement demandé grandit avec l'âge. Les créneaux exacts de chaque équipe sont communiqués à la rentrée.") + `
    <div class="grid md:grid-cols-2 gap-5 lg:gap-8">
      <div class="std reveal" data-rv>
        <p class="chip text-blood mb-3">En semaine</p>
        <h3 class="display text-3xl text-bone mb-3">Les entraînements</h3>
        <p class="text-sm text-ash mb-4">Une à trois séances par semaine selon la catégorie, en fin de journée, sur les terrains du club. Les gardiens ont en plus leur séance spécifique.</p>
        <p class="text-sm text-ash">La présence régulière fait partie de l'engagement : une absence se signale à l'éducateur.</p>
      </div>
      <div class="std reveal" data-rv style="transition-delay:.08s">
        <p class="chip text-blood mb-3">Le week-end</p>
        <h3 class="display text-3xl text-bone mb-3">Les matchs</h3>
        <p class="text-sm text-ash mb-4">Plateaux du samedi pour les plus jeunes, matchs de championnat le samedi ou le dimanche à partir du foot à 11.</p>
        <p class="text-sm text-ash">Les déplacements se font dans l'Essonne, en covoiturage entre familles.</p>
      </div>
    </div>
    ${callout(`<strong class="text-bone">Convocations et planning dans l'Espace Club</strong> — chaque licencié retrouve ses entraînements, ses convocations et les messages de son éducateur. ${textLink('Ouvrir l\'Espace Club', 'espace.html')}`, 'mt-8')}`,
      { alt: true }),

    section('cotisations', head('03 — Cotisations', 'Une cotisation,<br>tout compris.',
      "Licence FFF, assurance, encadrement diplômé et équipement : le prix affiché est le seul que vous payez.") +
      table(['Catégorie', 'Âge', 'Encadrement', 'Cotisation'], [
        ['École de foot', 'U6 – U13', 'Éducateurs diplômés FFF', '160 €'],
        ['Les Jeunes', 'U14 – U18', 'Éducateurs diplômés FFF', '175 €'],
        ['Séniors', '+18', 'Staff technique D1', '190 €'],
        ['Féminines', 'Tous âges', 'Section dédiée', '170 €'],
        ['Futsal', 'Tous âges', 'Encadrement spécifique', '140 €'],
        ['Loisir &amp; Vétérans', '+35', 'Autogéré', '150 €'],
      ], { amount: true }) + `
    <p class="reveal text-xs text-ash mt-5" data-rv>Montants pour la saison 2026/27, par joueur et pour la saison entière.</p>`),

    section('frais', head('04 — Frais &amp; aides', 'Pas de<br>mauvaise surprise.') +
      stds([
        ['Compris dans la cotisation', "La licence FFF, l'assurance, l'encadrement et l'équipement remis en début de saison."],
        ['Frais annexes &amp; déplacements', "Les déplacements se font en covoiturage. Stages, tournois extérieurs et articles de la boutique restent facultatifs."],
        ['Paiement &amp; aides', `Règlement possible en plusieurs fois. Les dispositifs d'aide à la pratique sportive (Pass'Sport, aides locales) sont acceptés selon votre éligibilité. ${textLink('Accès &amp; solidarité', 'index.html#solidarite', 'text-sm mt-2')}`],
      ], { cols: 'md:grid-cols-3', stagger: false }) + `
    ${callout(`<strong class="text-bone">Aucune famille ne doit renoncer au club pour des raisons financières.</strong> Les demandes d'aide sont étudiées en toute confidentialité par le bureau.`, 'mt-8')}`,
      { alt: true }),

    cta({
      eyebrow: 'S\'inscrire', title: 'Prêt pour<br>la saison ?',
      text: "L'inscription se fait en ligne en quelques minutes. Vous hésitez encore sur la catégorie ? Commencez par une séance d'essai.",
      buttons: [['S\'inscrire en ligne', 'inscription.html'], ['Demander un essai', 'essais.html'], ['Poser une question', 'club.html#aide']],
    }),
  ].join('\n'),
};

/* ============================== DÉVELOPPEMENT DU JOUEUR ============================== */
const developpement = {
  file: 'developpement.html',
  title: 'Développement du joueur',
  hasToc: true,
  description: "Le parcours de développement du joueur au FC MNVDB : les objectifs à chaque âge, les quatre piliers du travail et le suivi individuel.",
  body: [
    banner({
      crumbs: COMP, here: 'Développement du joueur', word: 'Progrès', small: true,
      eyebrow: 'Progresser, à son rythme',
      title: 'Développement<br><span class="text-blood">du joueur</span>',
      lead: "Un joueur ne se forme pas en une saison. Notre fil conducteur : la bonne exigence au bon âge, et des progrès que l'on prend le temps de regarder ensemble.",
      ctas: [['Les étapes par âge', '#etapes'], ['Le suivi individuel', '#suivi']],
      image: 'developpement.jpg', alt: 'Ballon de football posé sur la pelouse',
      caption: ['U6 → Séniors', 'Un parcours<br>étape par étape'],
    }),
    toc([['Les étapes', 'etapes'], ['Les 4 piliers', 'piliers'], ['Suivi individuel', 'suivi'], ['Aller plus loin', 'plus-loin']]),

    section('etapes', split(
      side('01 — Les étapes', 'À chaque âge,<br>son objectif.', [
        "On n'entraîne pas un enfant de sept ans comme un adolescent de seize. Chaque tranche d'âge a ses priorités, et c'est ce qui permet d'avancer sans brûler les étapes.",
        "Le passage d'une étape à l'autre se prépare : les éducateurs se transmettent les groupes et les repères de jeu restent les mêmes.",
      ], textLink('Voir les responsables de catégorie', 'encadrement.html#poles')),
      `<div class="reveal" data-rv style="transition-delay:.1s">
${poles([
        ['U6–U9', 'Éveil', 'Le plaisir d\'abord : motricité, conduite de balle et jeux réduits. Tout le monde joue, à tous les postes.'],
        ['U10–U13', 'Préformation', 'L\'âge d\'or de la technique : contrôles, passes, jeu des deux pieds et premiers repères collectifs.'],
        ['U14–U18', 'Formation', 'Le grand terrain : principes tactiques, travail athlétique adapté et apprentissage de l\'exigence.'],
        ['18 +', 'Performance &amp; transmission', 'Jouer pour gagner, et transmettre à son tour : beaucoup de nos séniors encadrent les plus jeunes.'],
      ])}
      </div>`, 'lg:grid-cols-[.8fr_1.2fr]'), { glow: 'bg-gold/15 -left-40 top-24' }),

    section('piliers', split(
      side('02 — Les quatre piliers', 'Ce que l\'on<br>travaille.', [
        "Chaque séance combine plusieurs de ces dimensions, avec un dosage qui évolue selon l'âge : presque tout pour la technique chez les plus jeunes, davantage de tactique et d'athlétique ensuite.",
      ], '', true),
      stds([
        ['Technique', "Le ballon avant tout : maîtrise, justesse des passes, finition. Beaucoup de répétitions, toujours en mouvement."],
        ['Tactique', "Comprendre le jeu : se placer, se démarquer, défendre ensemble. Des repères simples, identiques dans tout le club."],
        ['Athlétique', "Coordination, vitesse et endurance, intégrées au jeu et adaptées à la croissance de chacun."],
        ['Mental', "Confiance, concentration, respect du groupe et de l'arbitre : ce qui se construit au club sert bien au-delà du terrain."],
      ])), { alt: true }),

    section('suivi', head('03 — Suivi individuel', 'Des progrès<br>qui se voient.',
      "Chaque joueur est suivi sur la saison par son éducateur, et les familles sont tenues informées lors de points réguliers.") + feature({
      image: 'competition.jpg', alt: 'Ligne blanche tracée sur la pelouse d\'un terrain de football', chip: 'Réservé aux licenciés',
      eyebrow: 'Dans l\'Espace Club', title: 'Ma carte de joueur',
      text: "Une fois connecté, chaque joueur retrouve sa carte personnelle : son profil technique, sa progression au fil des matchs, ses défis de la semaine et ses vidéos. Ces informations restent privées — elles ne sont visibles que dans l'Espace Club.",
      points: [['Profil technique', 'Les points forts et les axes de travail'], ['Progression', 'Match après match'], ['Vidéos', 'Ajoutées par l\'éducateur']],
      link: ['Se connecter à l\'Espace Club', 'espace.html#joueur'],
    })),

    section('plus-loin', head('04 — Aller plus loin', 'Pour ceux qui<br>en veulent plus.') + links([
      ['Gardiens de but', 'Une séance spécifique chaque semaine, par petits groupes d\'âge.', 'gardiens.html'],
      ['Stages &amp; entraînement', 'Perfectionnement, stages d\'été et des vacances scolaires.', 'stages.html'],
      ['Parcours &amp; orientation', 'Sections sportives, détections, arbitrage, formation d\'éducateur.', 'parcours.html'],
    ]), { alt: true }),

    cta({
      eyebrow: 'Nous rejoindre', title: 'Venir voir<br>une séance ?',
      text: "Le meilleur moyen de comprendre notre façon de travailler, c'est d'y participer : deux ou trois entraînements avec le groupe, sans engagement.",
      buttons: [['Demander un essai', 'essais.html'], ['Voir l\'encadrement', 'encadrement.html']],
    }),
  ].join('\n'),
};

/* ============================== GARDIENS DE BUT ============================== */
const gardiens = {
  file: 'gardiens.html',
  title: 'Gardiens de but',
  hasToc: true,
  description: "L'école des gardiens du FC MNVDB : une séance hebdomadaire dédiée, les axes de travail du poste et la progression par âge.",
  body: [
    banner({
      crumbs: COMP, here: 'Gardiens de but', word: 'N° 1',
      eyebrow: 'Un poste à part',
      title: 'Gardiens<br><span class="text-blood">de but</span>',
      lead: "Dernier rempart et premier relanceur : le gardien a son propre entraînement, en complément des séances avec son équipe.",
      ctas: [['Les axes de travail', '#axes'], ['La séance spécifique', '#seance']],
      image: 'gardiens.jpg', alt: 'Gardien de but vu de dos à travers les filets de la cage',
      caption: ['L\'école des gardiens', 'Une séance dédiée<br>chaque semaine'],
    }),
    toc([['Le poste', 'poste'], ['Les axes', 'axes'], ['Par âge', 'ages'], ['La séance', 'seance'], ['Nous rejoindre', 'rejoindre']]),

    section('poste', split(
      photo('gardiens-gants.jpg', 'Gants de gardien de but posés sur la pelouse à côté d\'un plot', { ratio: 'aspect-[4/3.4]', chip: 'N° 1', note: 'Le poste<br>qu\'on choisit.' }),
      side('01 — Le poste', 'Seul dans sa cage,<br>jamais seul au club.', [
        "Un gardien touche moins de ballons que ses coéquipiers, mais chacun compte double. Le poste demande des gestes que le reste du groupe ne travaille jamais : c'est pour cela qu'il a son école.",
        "Tous les gardiens du club — des plus jeunes aux séniors — se retrouvent chaque semaine pour une séance dédiée, encadrée par un éducateur spécialisé. Plots, cages mobiles et matériel spécifique sont fournis.",
      ], textLink('Voir l\'encadrement', 'encadrement.html#specialistes')),
      'lg:grid-cols-[1fr_1fr]', 'items-center'), { glow: 'bg-gold/15 -right-40 top-24' }),

    section('axes', split(
      side('02 — Les axes de travail', 'Quatre chantiers<br>pour un poste.', [
        "La séance spécifique alterne ces quatre thèmes au fil de la saison, avec des exercices courts et beaucoup de répétitions.",
      ], '', true),
      stds([
        ['Prises de balle &amp; plongeons', "Les appuis, la position des mains, la réception au sol : les gestes de base, répétés jusqu'à devenir des réflexes."],
        ['Jeu au pied', "Relances courtes et longues, contrôle orienté sous pression : le gardien est le premier joueur de champ."],
        ['Lecture &amp; placement', "Fermer l'angle, anticiper une trajectoire, sortir ou rester sur sa ligne : décider vite, et bien."],
        ['Mental &amp; communication', "Diriger sa défense, rester concentré, passer à autre chose après une erreur : le caractère du poste."],
      ])), { alt: true }),

    section('ages', split(
      side('03 — Par âge', 'On ne naît<br>pas gardien.', [
        "Chez les plus jeunes, tout le monde passe dans le but. La spécialisation vient progressivement, quand l'envie est là.",
      ]),
      `<div class="reveal" data-rv style="transition-delay:.1s">
${poles([
        ['U8–U11', 'Découverte', 'Chacun essaie le poste à tour de rôle. On apprend à ne pas avoir peur du ballon et à tomber sans se faire mal.'],
        ['U12–U15', 'Spécialisation', 'Les gardiens volontaires rejoignent la séance spécifique : technique de base et jeu au pied.'],
        ['U16 +', 'Performance', 'Lecture du jeu, sorties aériennes, commandement de la défense et préparation des matchs.'],
      ])}
      </div>`, 'lg:grid-cols-[.8fr_1.2fr]')),

    section('seance', head('04 — La séance spécifique', 'Une heure<br>rien que pour eux.',
      "Une séance hebdomadaire, par petits groupes d'âge, en plus des entraînements collectifs. Le créneau est communiqué à la rentrée.") +
      steps([
        ['Échauffement du poste', "Appuis, mobilité et premières prises de balle, ballon en main."],
        ['Atelier technique', "Le thème du jour, décomposé puis enchaîné : plongeons, relances ou sorties."],
        ['Situations de match', "Face-à-face, centres, frappes enchaînées : on applique sous pression."],
        ['Retour au calme', "Étirements et échange avec l'éducateur sur ce qui a été travaillé."],
      ]), { alt: true }),

    band('gardiens-silhouette.jpg', 'Silhouette d\'un gardien de but captant le ballon', '« Dernier rempart,<br>premier relanceur. »', 'L\'école des gardiens du FC MNVDB'),

    cta({
      eyebrow: 'Nous rejoindre', title: 'Envie d\'enfiler<br>les gants ?',
      text: "La séance spécifique est ouverte à tous les gardiens licenciés au club. Nouveau joueur ? Commencez par une séance d'essai avec votre catégorie.",
      buttons: [['Demander un essai', 'essais.html'], ['Développement du joueur', 'developpement.html']],
    }),
  ].join('\n'),
};

/* ============================== PARCOURS & ORIENTATION ============================== */
const parcours = {
  file: 'parcours.html',
  title: 'Parcours &amp; orientation',
  hasToc: true,
  description: "Sections sportives scolaires, détections, double projet études et football, arbitrage, formation d'éducateur : le FC MNVDB accompagne ses jeunes.",
  body: [
    banner({
      crumbs: COMP, here: 'Parcours &amp; orientation', word: 'Cap', small: true,
      eyebrow: 'Et après ?',
      title: 'Parcours<br><span class="text-blood">&amp;</span> orientation',
      lead: "Concilier football et études, viser une section sportive, devenir arbitre ou éducateur : le club vous aide à y voir clair, sans vendre de rêve.",
      ctas: [['Les voies possibles', '#voies'], ['Notre rôle', '#accompagnement']],
      image: 'parcours.jpg', alt: 'Stade de football éclairé à la tombée de la nuit',
      caption: ['U13 → U18', 'Études &amp; football<br>le double projet'],
    }),
    toc([['Les voies', 'voies'], ['Notre rôle', 'accompagnement'], ['Parler vrai', 'parler-vrai'], ['En discuter', 'rejoindre']]),

    section('voies', head('01 — Les voies possibles', 'Quatre chemins,<br>aucun n\'exclut l\'autre.',
      "Il n'existe pas un seul parcours de footballeur. Voici ceux que nos jeunes empruntent le plus souvent, parfois en même temps.") +
      stds([
        ['Sections sportives scolaires', "Au collège puis au lycée, des horaires aménagés pour s'entraîner davantage sans quitter une scolarité classique. L'admission se fait sur dossier scolaire et tests sportifs.", 'Collège · Lycée'],
        ['Détections &amp; sélections', "Le District et la Ligue organisent des rassemblements par année d'âge. Les éducateurs du club y proposent les joueurs qui ont le profil.", 'District · Ligue'],
        ['Le double projet', "Les études d'abord, le football avec : un bon niveau en club est compatible avec toutes les filières, à condition de s'organiser.", 'Études + football'],
        ['Arbitre ou éducateur', "Rester dans le football autrement : les formations fédérales sont accessibles dès l'adolescence, et le club accompagne les volontaires.", 'Formations fédérales'],
      ], { cols: 'sm:grid-cols-2 lg:grid-cols-4', stagger: false }), { glow: 'bg-gold/15 -left-40 top-24' }),

    section('accompagnement', head('02 — Notre rôle', 'Comment le club<br>vous accompagne.',
      "L'éducateur de la catégorie et le responsable technique sont vos premiers interlocuteurs. Ils connaissent le joueur et les échéances.") +
      steps([
        ['Faire le point', "Un échange entre le joueur, sa famille et l'éducateur sur l'envie, le niveau et le projet scolaire."],
        ['Repérer les échéances', "Dates des tests, des dossiers d'admission et des rassemblements : tout se joue souvent dès l'hiver."],
        ['Préparer le dossier', "Bulletins scolaires, avis de l'éducateur, attestation du club : nous fournissons ce qui dépend de nous."],
        ['Garder le cap', "Quelle que soit l'issue, le joueur garde sa place dans son groupe et continue de progresser au club."],
      ]), { alt: true }),

    section('parler-vrai', split(
      side('03 — Parler vrai', 'Ce que le club<br>ne promet pas.', [
        "Très peu de jeunes joueurs deviennent professionnels, et aucun club amateur sérieux ne peut garantir une place en centre de formation. Nous ne le ferons pas.",
        "Ce que nous pouvons promettre : un avis honnête sur le niveau du joueur, un cadre pour progresser, et l'attention portée à ce que le football n'empiète jamais sur l'école.",
      ]),
      `<div class="space-y-5">
        ${callout(`<strong class="text-bone">L'école reste la priorité.</strong> En cas de difficulté scolaire, l'éducateur et la famille adaptent ensemble le rythme des entraînements.`)}
        ${callout(`<strong class="text-bone">Méfiez-vous des promesses.</strong> Un essai payant, un « agent » qui démarche un mineur, une place garantie contre de l'argent : parlez-en d'abord à votre éducateur.`)}
        ${callout(`<strong class="text-bone">Un joueur qui part reste des nôtres.</strong> Rejoindre une structure de niveau supérieur est une fierté pour le club, et la porte reste ouverte.`)}
      </div>`, 'lg:grid-cols-[1fr_1fr]')),

    band('parcours-horizon.jpg', 'Cage de but sur un terrain au coucher du soleil', '« Viser haut,<br>garder les pieds sur terre. »', 'Études et football, le double projet'),

    cta({
      eyebrow: 'En discuter', title: 'Un projet<br>en tête ?',
      text: "Parlez-en à l'éducateur de la catégorie, ou écrivez au club : le responsable technique vous recontacte pour faire le point.",
      buttons: [['Écrire au club', 'mailto:fc.mnvdb@free.fr?subject=Parcours%20et%20orientation'], ['Développement du joueur', 'developpement.html'], ['Voir l\'encadrement', 'encadrement.html']],
    }),
  ].join('\n'),
};

export default [engagement, developpement, gardiens, parcours];
