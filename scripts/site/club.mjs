// Identité du club : un seul fichier (club.json à la racine) pour le nom, les couleurs, les chiffres.
// Les couleurs sont appliquées à toutes les pages par scripts/build-pages.mjs (voir THEME dans ce script).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const CLUB = JSON.parse(readFileSync(join(ROOT, 'club.json'), 'utf8'));

/** Palette « source » des fichiers du dépôt (celle du FC MNVDB). Ne pas modifier : club.json fait foi. */
export const CANON = { primary: '#E63946', primaryLight: '#FF4D5A', primaryDark: '#B32330', accent: '#F4A261' };

export const hexToRgb = hex => { const h = hex.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };

/** Remplace une palette par une autre dans un HTML/CSS : codes hex (toute casse) et triplets rgb(a) « r,g,b ». */
export function applyTheme(html, from, to) {
  for (const k of Object.keys(CANON)) {
    const a = (from[k] || CANON[k]).toUpperCase(), b = (to[k] || CANON[k]).toUpperCase();
    if (a === b) continue;
    const [r1, g1, b1] = hexToRgb(a), [r2, g2, b2] = hexToRgb(b);
    html = html.replace(new RegExp(a, 'gi'), b)
      .replace(new RegExp(`\\b${r1},\\s*${g1},\\s*${b1}\\b`, 'g'), `${r2},${g2},${b2}`);
  }
  return html;
}
