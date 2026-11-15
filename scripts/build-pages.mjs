// Génère les sous-pages du site et met à jour le menu partagé.
//   node scripts/build-pages.mjs
// Sources : scripts/site/ (menu.mjs = menus, shell.mjs = gabarit, pages-*.mjs = contenus).
// index.html et encadrement.html sont écrites à la main : seules les zones entre repères
// (NAV, NAV-CSS, NAV-JS, FOOT) y sont remplacées.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { navHTML, NAV_CSS, NAV_JS } from './site/menu.mjs';
import { page, footer, FOOT_CSS } from './site/shell.mjs';
import competition from './site/pages-competition.mjs';
import parcours from './site/pages-parcours.mjs';
import club from './site/pages-club.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pages = [...competition, ...parcours, ...club];

for (const p of pages) {
  writeFileSync(join(ROOT, p.file), page(p));
  console.log('écrit   ', p.file);
}

/** Remplace ce qui se trouve entre deux repères ; un repère absent est ignoré. */
function between(src, [start, end], content, file) {
  const a = src.indexOf(start), b = src.indexOf(end);
  if (a < 0 && b < 0) return src;
  if (a < 0 || b < a) throw new Error(`${file} : repères ${start} … ${end} incomplets`);
  return src.slice(0, a + start.length) + '\n' + content + '\n' + src.slice(b);
}

const ZONES = file => [
  [['<!-- NAV:START -->', '<!-- NAV:END -->'], navHTML(file)],
  [['/* NAV-CSS:START */', '/* NAV-CSS:END */'], NAV_CSS + FOOT_CSS],
  [['/* NAV-JS:START */', '/* NAV-JS:END */'], NAV_JS],
  [['<!-- FOOT:START -->', '<!-- FOOT:END -->'], footer(file)],
];

for (const file of ['index.html', 'encadrement.html']) {
  const path = join(ROOT, file);
  const before = readFileSync(path, 'utf8');
  const after = ZONES(file).reduce((src, [marks, content]) => between(src, marks, content, file), before);
  if (after !== before) writeFileSync(path, after);
  console.log(after !== before ? 'mis à jour' : 'inchangé  ', file);
}

console.log(`\n${pages.length} pages générées.`);
