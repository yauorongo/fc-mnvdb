// ============================================================================
//  FC MNVDB — Robot Agenda  (lancé par GitHub Actions, SANS clé)
// ----------------------------------------------------------------------------
//  Récupère le calendrier / résultats / classement du club depuis l'API
//  officielle FFF (DOFA) — le jeton est public et récupéré automatiquement,
//  donc AUCUNE clé à demander — puis réécrit ./agenda.json au format du site.
//
//  Sécurité : si la récupération échoue ou renvoie du vide, le script NE touche
//  PAS à agenda.json (on garde la dernière version valide). Le site n'est jamais
//  cassé.
//
//  ⚠️ Les endpoints DOFA ne sont pas documentés publiquement. Au premier passage
//  sur GitHub, ce script journalise ce qu'il trouve : on ajuste alors 2–3 lignes
//  (ids d'équipe / de poule) à partir des logs de l'Action. Voir README-AGENDA.md.
// ============================================================================
import { writeFileSync, readFileSync, existsSync } from 'node:fs';

const OUT = new URL('../agenda.json', import.meta.url);

const CLUB = { name: 'FC MNVDB', fffId: process.env.FFF_CLUB_ID || '551438' };
// À renseigner (secrets/variables du repo GitHub) une fois identifiés — voir README :
const EQUIPE_ID = process.env.FFF_EQUIPE_ID || ''; // équipe Séniors 1 (calendrier/résultats)
const POULE_ID  = process.env.FFF_POULE_ID  || ''; // poule (classement)

const DOFA = 'https://api-dofa.prd-aws.fff.fr';

// En-têtes "navigateur" pour éviter les blocages 403 côté FFF.
const BROWSER = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
  'Accept': 'application/json, text/plain, */*',
  'Accept-Language': 'fr-FR,fr;q=0.9',
  'Referer': 'https://www.fff.fr/',
  'Origin': 'https://www.fff.fr',
};
const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MOIS_CAP = MOIS.map(m => m[0].toUpperCase() + m.slice(1));
const JOURS = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
const pad = n => String(n).padStart(2, '0');

async function getToken() {
  const r = await fetch('https://www.fff.fr/api/dofa/token', { headers: { ...BROWSER } });
  if (!r.ok) throw new Error('jeton DOFA → HTTP ' + r.status);
  const j = await r.json();
  const token = j.token || j.access_token || (typeof j === 'string' ? j : '');
  if (!token) throw new Error('jeton DOFA introuvable dans la réponse');
  return token;
}

async function api(path, token) {
  const r = await fetch(DOFA + path, { headers: { ...BROWSER, Authorization: 'Bearer ' + token } });
  if (!r.ok) throw new Error('DOFA ' + path + ' → HTTP ' + r.status);
  return r.json();
}

// Regroupe les matchs à venir par mois (mois courant en premier).
function toMonths(matches, now = new Date()) {
  const groups = new Map();
  for (const m of matches) {
    const d = new Date(m.dateISO);
    if (isNaN(d)) continue;
    const key = d.getFullYear() + '-' + d.getMonth();
    if (!groups.has(key)) groups.set(key, { y: d.getFullYear(), mo: d.getMonth(), items: [] });
    groups.get(key).items.push({
      type: 'match', day: pad(d.getDate()), wd: JOURS[d.getDay()],
      home: m.home, comp: m.comp || 'Séniors · D1',
      team: m.home ? CLUB.name : m.opp,
      verb: m.home ? 'reçoit' : 'se déplace chez',
      opp: m.opp, time: m.time || '', venue: m.venue || '',
    });
  }
  return [...groups.values()]
    .filter(g => (g.y > now.getFullYear()) || (g.y === now.getFullYear() && g.mo >= now.getMonth()))
    .sort((a, b) => (a.y - b.y) || (a.mo - b.mo))
    .map(g => ({
      label: MOIS_CAP[g.mo] + ' ' + g.y,
      current: g.y === now.getFullYear() && g.mo === now.getMonth(),
      items: g.items.sort((a, b) => a.day.localeCompare(b.day)),
    }));
}

async function build() {
  const token = await getToken();
  console.log('✓ jeton DOFA obtenu');

  if (!EQUIPE_ID || !POULE_ID) {
    // Passage "découverte" : on liste les équipes/compétitions du club pour aider à
    // renseigner FFF_EQUIPE_ID / FFF_POULE_ID, puis on s'arrête sans rien écraser.
    console.log('ℹ️ FFF_EQUIPE_ID / FFF_POULE_ID non renseignés — passage découverte.');
    try {
      const club = await api('/api/clubs/' + CLUB.fffId, token);
      console.log('Club:', JSON.stringify(club).slice(0, 800));
    } catch (e) { console.log('Découverte club impossible:', e.message); }
    try {
      const eng = await api('/api/clubs/' + CLUB.fffId + '/engagements', token);
      console.log('Engagements:', JSON.stringify(eng).slice(0, 1500));
    } catch (e) { console.log('Découverte engagements impossible:', e.message); }
    throw new Error('IDs manquants — renseignez FFF_EQUIPE_ID et FFF_POULE_ID (voir logs ci-dessus).');
  }

  // ---- Calendrier + résultats de l'équipe -----------------------------------
  // TODO(à confirmer au 1er run) : chemin exact des matchs d'une équipe.
  const cal = await api('/api/equipes/' + EQUIPE_ID + '/matchs', token);
  const rows = cal['hydra:member'] || cal.matchs || cal || [];
  const now = new Date();
  const upcoming = [], done = [];
  for (const m of rows) {
    const homeIsUs = String(m.home_team?.club?.cl_no || m.home?.club?.id || '') === CLUB.fffId
      || (m.home_team?.short_name || '').toUpperCase().includes('MNVDB');
    const opp = homeIsUs ? (m.away_team?.short_name || m.away?.name) : (m.home_team?.short_name || m.home?.name);
    const dateISO = m.date || m.match_date;
    const rec = {
      dateISO, time: (dateISO || '').slice(11, 16), home: homeIsUs, opp,
      comp: m.competition?.name || m.poule?.competition?.name || 'Séniors · D1',
      venue: m.terrain?.name || '',
    };
    if (m.home_score == null && new Date(dateISO) >= now) upcoming.push(rec);
    else if (m.home_score != null) {
      const gf = homeIsUs ? m.home_score : m.away_score;
      const ga = homeIsUs ? m.away_score : m.home_score;
      const d = new Date(dateISO);
      done.push({
        home: m.home_team?.short_name || m.home?.name,
        away: m.away_team?.short_name || m.away?.name,
        score: `${m.home_score} – ${m.away_score}`,
        date: d.getDate() + ' ' + MOIS[d.getMonth()],
        out: gf > ga ? 'V' : gf < ga ? 'D' : 'N',
        _t: +d,
      });
    }
  }

  // ---- Classement -----------------------------------------------------------
  const clsRaw = await api('/api/phases/' + POULE_ID + '/classement_journees', token);
  const clsRows = clsRaw['hydra:member'] || clsRaw.classement || clsRaw || [];
  const standings = clsRows.map(r => ({
    pos: r.rank ?? r.position,
    team: r.equipe?.club?.name || r.club?.name || r.team,
    j: r.total_games_count ?? r.played, g: r.won_games_count ?? r.won,
    n: r.draw_games_count ?? r.drawn, p: r.lost_games_count ?? r.lost,
    pts: r.point_count ?? r.points,
    me: String(r.equipe?.club?.cl_no || '') === CLUB.fffId || (r.equipe?.club?.name || '').toUpperCase().includes('MNVDB'),
  }));

  const data = {
    live: true,
    updatedAt: new Date().toISOString(),
    competition: clsRaw.competition?.name || "Séniors D1 · District de l'Essonne",
    months: toMonths(upcoming, now),
    results: done.sort((a, b) => b._t - a._t).slice(0, 5).map(({ _t, ...r }) => r),
    standings,
  };

  if (!data.months.length && !data.standings.length) throw new Error('données vides — on ne réécrit pas agenda.json');
  return data;
}

try {
  const data = await build();
  writeFileSync(OUT, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`✓ agenda.json mis à jour — ${data.months.length} mois, ${data.results.length} résultats, ${data.standings.length} lignes de classement.`);
} catch (err) {
  console.error('⚠️ Mise à jour ignorée :', err.message);
  if (!existsSync(OUT)) {
    console.error('   agenda.json absent — créez-le d\'abord (données d\'exemple).');
    process.exit(1);
  }
  console.error('   agenda.json existant conservé. Le site continue de fonctionner.');
  process.exit(0); // n'échoue pas l'Action pour ne pas spammer d'alertes
}
