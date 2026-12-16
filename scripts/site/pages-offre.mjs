// Page « Pour les clubs » : l'offre site + Espace Club présentée aux autres clubs.
import { banner, toc, section, head, stds, photoCard, links, faq, cta, textLink } from './shell.mjs';
import { CLUB } from './club.mjs';

const MAIL = `mailto:${CLUB.email}?subject=Pr%C3%A9sentation%20de%20la%20plateforme%20pour%20mon%20club`;

const offre = {
  file: 'clubs.html',
  title: 'Pour les clubs',
  hasToc: true,
  description: "Site vitrine + Espace Club pour les clubs de football amateurs : carte joueur, convocations, planning, messagerie, inscriptions en ligne. Démo en un clic.",
  body: [
    banner({
      here: 'Pour les clubs', word: 'Clubs', small: true,
      eyebrow: 'Site + Espace Club, pour les clubs amateurs',
      title: 'Votre club mérite mieux<br><span class="text-blood">qu\'un groupe WhatsApp.</span>',
      lead: "Un site public qui donne envie de s'inscrire, et un espace privé où joueurs, parents, éducateurs et dirigeants retrouvent tout : carte du joueur, convocations, planning, messagerie, inscriptions. Zéro papier, zéro information perdue.",
      ctas: [['Essayer la démo joueur', 'espace.html?demo=joueur'], ['Demander une présentation', MAIL]],
      image: 'huddle.jpg', alt: 'Regroupement d\'une équipe autour de son éducateur',
      caption: ['Démo en ligne', 'Aucune installation<br>Vos couleurs en 1 minute'],
    }),
    toc([['Pour qui', 'pourqui'], ['Ce que ça fait', 'fonctions'], ['Démo', 'demo'], ['Formules', 'formules'], ['Questions', 'questions']]),

    section('pourqui', head('01 — Pour qui', 'Un espace<br>pour chacun.',
      "La même plateforme, vue différemment selon qui se connecte. Chacun ne voit que ce qui le concerne.") + `
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
${[
      { image: 'clubhouse.jpg', alt: 'Club-house d\'un club de football amateur', chip: 'Dirigeants', eyebrow: 'Président · secrétaire · trésorier', title: 'Le bureau',
        text: "Inscriptions et paiements en ligne, licenciés à jour, messages reçus du site, chiffres du club en temps réel.", link: ['Voir la démo admin', 'espace.html?demo=admin'] },
      { image: 'huddle.jpg', alt: 'Regroupement d\'une équipe autour de son éducateur', chip: 'Éducateurs', eyebrow: 'Coachs · adjoints', title: 'Le staff',
        text: "Effectif en cartes ou en liste, notes de match, convocations en un clic, planning, vidéos et carnet de chaque joueur.", link: ['Voir la démo coach', 'espace.html?demo=coach'] },
      { image: 'parents.jpg', alt: 'Familles au bord d\'un terrain pendant un match', chip: 'Familles', eyebrow: 'Parents', title: 'Les parents',
        text: "Convocations à confirmer, rappels automatiques, absences et certificats, validation de ce que l'enfant partage.", link: ['Voir la démo parent', 'espace.html?demo=parent'] },
      { image: 'jeunes.jpg', alt: 'Jeune joueuse courant vers le ballon pendant un match', chip: 'Licenciés', eyebrow: 'Joueurs · joueuses', title: 'Les joueurs',
        text: "Une carte Or, Argent ou Bronze qui évolue avec la saison : niveau, trophées, forme, classements, vidéos — et une carte à partager.", link: ['Voir la démo joueur', 'espace.html?demo=joueur'] },
    ].map((c, i) => photoCard(c, i)).join('\n')}
    </div>`),

    section('fonctions', head('02 — Ce que ça fait', 'Tout le club,<br>au même endroit.') + stds([
      ['Site public prêt à l\'emploi', "Accueil, compétition, loisir, stages, actus, boutique, calendrier : des pages déjà écrites, à vos couleurs, que vous complétez.", 'Site'],
      ['Carte joueur façon jeu vidéo', "Qualités, note générale, niveau, trophées, forme des 5 derniers matchs, classements de l'équipe.", 'Joueurs'],
      ['Convocations & planning', "Le coach convoque, le joueur ou le parent confirme, un rappel part deux jours avant.", 'Staff'],
      ['Inscriptions en ligne', "Dossier en 4 étapes et paiement en ligne, avec reçu. Fini les chèques et les photocopies.", 'Bureau'],
      ['Messagerie & boîte du site', "Les visiteurs écrivent au club depuis le site, photos et vidéos comprises ; le staff répond depuis l'Espace Club.", 'Tous'],
      ['Partage encadré', "Réseaux sociaux et profil public du joueur uniquement après validation d'un parent et du coach.", 'Familles'],
      ['Santé & carnet', "Absences, blessures et certificats déclarés par les parents ; objectifs de saison et bilans tenus par le coach.", 'Suivi'],
      ['Vos couleurs en 1 minute', "Un seul fichier (nom, villes, couleurs, logo) et tout le site se met à vos couleurs.", 'Technique'],
    ], { cols: 'sm:grid-cols-2 lg:grid-cols-4', stagger: false }), { alt: true, glow: 'bg-gold/15 -left-40 top-24' }),

    section('demo', head('03 — Démo en un clic', 'Essayez,<br>sans rien installer.',
      "Trois accès de démonstration, avec des données fictives. Rien à créer, rien à saisir.") + links([
      ['Démo joueur', 'La carte, les trophées, les classements, le partage de profil.', 'espace.html?demo=joueur'],
      ['Démo coach', 'L\'effectif en cartes ou en liste, la fiche joueur et les réglages.', 'espace.html?demo=coach'],
      ['Démo parent', 'La convocation à confirmer, la santé, les validations.', 'espace.html?demo=parent'],
    ])),

    section('formules', head('04 — Formules', 'Simple,<br>sans surprise.',
      "Les tarifs dépendent de la taille du club et de l'accompagnement souhaité : parlons-en.") + stds([
      ['Site vitrine', "Le site public à vos couleurs, hébergé, avec le calendrier et les actus. Vous gardez la main sur les contenus.", 'Sur devis'],
      ['Site + Espace Club', "Le site et la plateforme complète : joueurs, parents, staff, inscriptions et paiements en ligne.", 'Sur devis'],
      ['Accompagnement', "Mise en place avec votre bureau, import des licenciés, formation des éducateurs, assistance pendant la saison.", 'Option'],
    ], { cols: 'md:grid-cols-3', stagger: false }) + `
    <p class="reveal text-sm text-ash mt-8 max-w-2xl" data-rv>Le club reste propriétaire de ses données. ${textLink('Demander un devis', MAIL)}</p>`, { alt: true }),

    section('questions', head('05 — Questions', 'Ce que les clubs<br>nous demandent.') + faq([
      ['Et nos données ?', "Elles appartiennent au club. Export complet à tout moment, suppression sur demande. Les mineurs ne partagent rien sans l'accord d'un parent et d'un éducateur."],
      ['Faut-il un informaticien dans le club ?', "Non. Le bureau et les éducateurs utilisent l'Espace Club depuis un téléphone. La mise en place est accompagnée."],
      ['Peut-on garder notre site actuel ?', "Oui : l'Espace Club peut vivre seul, relié par un simple lien depuis votre site."],
      ['Comment démarre-t-on la saison ?', "Import des licenciés depuis un fichier (Footclubs, tableur), création des catégories, puis chaque famille reçoit son accès."],
      ['Et si on arrête ?', "Vous récupérez vos données et vos contenus. Aucun engagement au-delà de la saison."],
    ])),

    cta({
      id: 'contact', eyebrow: 'On en parle ?', title: 'Une présentation<br>de 30 minutes.',
      text: "Montrez-nous comment votre club fonctionne aujourd'hui ; on vous montre ce que ça donne à vos couleurs.",
      buttons: [['Demander une présentation', MAIL], ['Essayer la démo joueur', 'espace.html?demo=joueur']],
    }),
  ].join('\n'),
};

export default [offre];
