// ============================================================================
//  FC MNVDB — Proxy Agenda (données FFF → format du site)
// ----------------------------------------------------------------------------
//  Pourquoi ce fichier ?
//  Le site est statique : il ne peut PAS appeler la FFF directement (CORS +
//  jeton d'authentification). Cette petite fonction serveur fait l'intermédiaire :
//  elle récupère le calendrier / les résultats / le classement, les convertit
//  au format attendu par le site, et les renvoie en JSON (avec CORS + cache).
//
//  Le site (index.html → AGENDA_API_URL) appelle cette fonction. Rien d'autre
//  à changer dans le design : mêmes onglets, même style.
//
//  Compatible Vercel (ce fichier tel quel dans /api) et adaptable Netlify /
//  Cloudflare Workers (voir README-AGENDA.md).
//
//  ---- FORMAT DE SORTIE ATTENDU PAR LE SITE (contrat JSON) -------------------
//  {
//    competition: "Séniors D1 · District de l'Essonne",
//    months: [ { label:"Septembre 2026", current:true, items:[
//        { type:"match", day:"07", wd:"Dim", home:true, comp:"Séniors · D1",
//          team:"FC MNVDB", verb:"reçoit", opp:"US Palaiseau",
//          time:"15:00", venue:"Stade de Nozay" },
//        { type:"event", day:"23", wd:"Sam", title:"Reprise…", time:"10:00", venue:"…" }
//    ]} ],
//    results:   [ { home, score:"3 – 1", away, date:"31 mai", out:"V"|"N"|"D" } ],
//    standings: [ { pos, team, j, g, n, p, pts, me:true } ]
//  }
// ============================================================================

// ---- CONFIGURATION (via variables d'environnement de l'hébergeur) ----------
const SOURCE      = process.env.AGENDA_SOURCE || 'liguesdefoot'; // 'liguesdefoot' | 'dofa'
const CLUB_NAME   = process.env.CLUB_NAME     || 'FC MNVDB';     // pour marquer notre équipe (me:true)
const CACHE_TTL   = Number(process.env.CACHE_TTL || 900) * 1000; // 15 min par défaut
const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || '*';           // idéalement: https://votre-domaine.fr

// LiguesDeFoot (gratuit pour les clubs — demande d'accès: info@liguesdefoot.fr)
const LDF_BASE = process.env.LDF_BASE || 'https://api.liguesdefoot.fr'; // à confirmer avec eux
const LDF_KEY  = process.env.LDF_KEY  || '';                            // clé fournie par LiguesDeFoot
const LDF_CLUB = process.env.LDF_CLUB || '';                            // identifiant du club chez eux

// FFF DOFA (officiel mais fragile : jeton + endpoints non documentés)
const DOFA_BASE   = 'https://api-dofa.prd-aws.fff.fr';
const DOFA_EQUIPE = process.env.DOFA_EQUIPE || ''; // id d'équipe FFF (ex. depuis la page club 551438)
const DOFA_POULE  = process.env.DOFA_POULE  || ''; // id compétition/phase/poule pour le classement

// ---- petit cache mémoire (par instance chaude) -----------------------------
let CACHE = { at: 0, data: null };

const MOIS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MOIS_CAP = MOIS.map(m => m[0].toUpperCase() + m.slice(1));
const JOURS = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
const pad = n => String(n).padStart(2, '0');

// Regroupe une liste de matchs à venir par mois, mois courant en premier.
function toMonths(matches, now = new Date()) {
  const byKey = new Map();
  for (const m of matches) {
    const d = new Date(m.dateISO);
    const key = d.getFullYear() + '-' + d.getMonth();
    if (!byKey.has(key)) byKey.set(key, { y: d.getFullYear(), mo: d.getMonth(), items: [] });
    byKey.get(key).items.push({
      type: 'match', day: pad(d.getDate()), wd: JOURS[d.getDay()],
      home: m.home, comp: m.comp, team: m.home ? CLUB_NAME : m.team,
      verb: m.home ? 'reçoit' : 'se déplace chez',
      opp: m.opp, time: m.time || '', venue: m.venue || '',
    });
  }
  return [...byKey.values()]
    .sort((a, b) => (a.y - b.y) || (a.mo - b.mo))
    .map(g => ({
      label: MOIS_CAP[g.mo] + ' ' + g.y,
      current: g.y === now.getFullYear() && g.mo === now.getMonth(),
      items: g.items.sort((a, b) => a.day.localeCompare(b.day)),
    }));
}

// ============================================================================
//  SOURCE A — LiguesDeFoot (recommandé : simple, gratuit pour les clubs)
//  ⚠️ Confirmez les chemins exacts d'endpoints avec info@liguesdefoot.fr,
//     puis ajustez les 3 fetch ci-dessous. La logique de mapping est prête.
// ============================================================================
async function fromLiguesDeFoot() {
  const h = { 'Accept': 'application/json', ...(LDF_KEY ? { 'Authorization': 'Bearer ' + LDF_KEY } : {}) };
  const get = async (path) => {
    const r = await fetch(LDF_BASE + path, { headers: h });
    if (!r.ok) throw new Error('LDF ' + path + ' → ' + r.status);
    return r.json();
  };

  // TODO: remplacer par les endpoints exacts communiqués par LiguesDeFoot.
  const [fixtures, resultsRaw, rankingRaw] = await Promise.all([
    get(`/clubs/${LDF_CLUB}/calendrier`),
    get(`/clubs/${LDF_CLUB}/resultats`),
    get(`/clubs/${LDF_CLUB}/classement`),
  ]);

  const matches = (fixtures.matches || fixtures || []).map(m => ({
    dateISO: m.date, time: (m.date || '').slice(11, 16),
    home: m.homeClub?.includes(CLUB_NAME) ?? m.home,
    team: m.homeClub?.includes(CLUB_NAME) ? m.awayClub : m.homeClub,
    opp:  m.homeClub?.includes(CLUB_NAME) ? m.awayClub : m.homeClub,
    comp: m.competition || 'Séniors · D1', venue: m.venue || '',
  }));

  const results = (resultsRaw.matches || resultsRaw || []).map(m => {
    const us = (m.homeClub || '').includes(CLUB_NAME);
    const gf = us ? m.homeScore : m.awayScore;
    const ga = us ? m.awayScore : m.homeScore;
    const d = new Date(m.date);
    return {
      home: m.homeClub, away: m.awayClub, score: `${m.homeScore} – ${m.awayScore}`,
      date: d.getDate() + ' ' + MOIS[d.getMonth()],
      out: gf > ga ? 'V' : gf < ga ? 'D' : 'N',
    };
  });

  const standings = (rankingRaw.ranking || rankingRaw || []).map(r => ({
    pos: r.rank, team: r.club, j: r.played, g: r.won, n: r.drawn, p: r.lost, pts: r.points,
    me: (r.club || '').includes(CLUB_NAME),
  }));

  return {
    competition: rankingRaw.competition || "Séniors D1 · District de l'Essonne",
    months: toMonths(matches), results, standings,
  };
}

// ============================================================================
//  SOURCE B — FFF DOFA (officiel, mais jeton requis + endpoints non documentés)
//  Récupère un jeton, puis interroge l'API. À compléter avec les bons ids.
// ============================================================================
async function dofaToken() {
  const r = await fetch('https://www.fff.fr/api/dofa/token', { headers: { 'Accept': 'application/json' } });
  if (!r.ok) throw new Error('DOFA token → ' + r.status);
  const j = await r.json();
  return j.token || j.access_token || j;
}

async function fromDofa() {
  const token = await dofaToken();
  const h = { 'Authorization': 'Bearer ' + token, 'Accept': 'application/json' };
  const get = async (path) => {
    const r = await fetch(DOFA_BASE + path, { headers: h });
    if (!r.ok) throw new Error('DOFA ' + path + ' → ' + r.status);
    return r.json();
  };

  // TODO: renseigner DOFA_EQUIPE / DOFA_POULE et ajuster les chemins réels.
  const calendrier = await get(`/api/compets/engagements?equipe=${DOFA_EQUIPE}`);
  const classement = await get(`/api/classement_journees?poule=${DOFA_POULE}`);

  // Le mapping dépend du schéma exact renvoyé par DOFA — à finaliser après test.
  const matches = (calendrier['hydra:member'] || []).map(m => ({
    dateISO: m.date, time: (m.date || '').slice(11, 16),
    home: (m.home_team?.club?.name || '').includes(CLUB_NAME),
    team: m.away_team?.short_name, opp: m.away_team?.short_name,
    comp: m.competition?.name || 'Séniors · D1', venue: m.terrain?.name || '',
  }));
  const standings = (classement['hydra:member'] || []).map(r => ({
    pos: r.rank, team: r.equipe?.club?.name, j: r.total_games_count,
    g: r.won_games_count, n: r.draw_games_count, p: r.lost_games_count, pts: r.point_count,
    me: (r.equipe?.club?.name || '').includes(CLUB_NAME),
  }));
  return { competition: "Séniors D1 · District de l'Essonne", months: toMonths(matches), results: [], standings };
}

// ---- Handler (Vercel: export default) --------------------------------------
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', ALLOW_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }

  try {
    if (CACHE.data && (Date.now() - CACHE.at) < CACHE_TTL) {
      res.setHeader('X-Cache', 'HIT');
      res.status(200).json(CACHE.data);
      return;
    }
    const data = SOURCE === 'dofa' ? await fromDofa() : await fromLiguesDeFoot();
    CACHE = { at: Date.now(), data };
    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=1800');
    res.status(200).json(data);
  } catch (err) {
    // En cas d'échec, on renvoie une erreur : le site garde alors ses données d'exemple.
    res.status(502).json({ error: String(err && err.message || err) });
  }
}
