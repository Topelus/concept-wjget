#!/usr/bin/env node
// Adapte un site Astro construit (dist/) pour GitHub Pages sous un sous-chemin.
// Usage : node scripts/deploy-gh-pages.mjs <dist> <base> <ancienne-origine> <nouvelle-url>
//   ex. : node scripts/deploy-gh-pages.mjs dist /demo-les-roniers https://les-roniers.kanvostudio.com https://topelus.github.io/demo-les-roniers
//
// - préfixe les chemins absolus (« /contact/ », « /_astro/… », « /videos/… ») par la base ;
// - remplace l'ancienne origine (canoniques, Open Graph, sitemap, JSON-LD) par la nouvelle URL ;
// - vérifie ensuite que chaque lien interne pointe vers un fichier existant.
// Le jour où le site aura son propre domaine (CNAME), ce script devient inutile.

import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const [dist, rawBase, oldOrigin, newUrl] = process.argv.slice(2);
if (!dist || !rawBase || !oldOrigin || !newUrl) {
  console.error('Usage : node deploy-gh-pages.mjs <dist> <base> <ancienne-origine> <nouvelle-url>');
  process.exit(1);
}
const base = '/' + rawBase.replace(/^\/+|\/+$/g, ''); // « /demo-x »
const oldO = oldOrigin.replace(/\/+$/, '');
const newU = newUrl.replace(/\/+$/, '');

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Préfixe un chemin absolu s'il ne l'est pas déjà (et ignore « // » protocolaire).
const prefix = (url) => {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  if (url === base || url.startsWith(base + '/')) return url;
  return base + url;
};

const ATTRS = 'href|src|action|poster|content|component-url|renderer-url|before-hydration-url|data-[\\w-]+';
const attrRe = new RegExp(`(\\s(?:${ATTRS})=)(["'])(\\/[^"']*)\\2`, 'g');
const srcsetRe = /(\s(?:srcset|imagesrcset)=)(["'])([^"']*)\2/g;
const cssUrlRe = /url\(\s*(["']?)(\/[^)"']*)\1\s*\)/g;

const fixHtml = (s) =>
  s
    .replace(attrRe, (_, a, q, url) => `${a}${q}${prefix(url)}${q}`)
    .replace(srcsetRe, (_, a, q, list) =>
      `${a}${q}${list
        .split(',')
        .map((part) => part.replace(/^(\s*)(\S+)/, (m, sp, url) => sp + prefix(url)))
        .join(',')}${q}`,
    )
    .replace(cssUrlRe, (_, q, url) => `url(${q}${prefix(url)}${q})`);

const fixCss = (s) => s.replace(cssUrlRe, (_, q, url) => `url(${q}${prefix(url)}${q})`);

let changed = 0;
for (const file of walk(dist)) {
  const ext = extname(file);
  if (!['.html', '.css', '.xml', '.txt', '.webmanifest', '.json'].includes(ext)) continue;
  const before = readFileSync(file, 'utf8');
  let after = before.split(oldO).join(newU);
  if (ext === '.html') after = fixHtml(after);
  if (ext === '.css') after = fixCss(after);
  if (after !== before) {
    writeFileSync(file, after);
    changed++;
  }
}
writeFileSync(join(dist, '.nojekyll'), '');
console.log(`✓ ${changed} fichier(s) adapté(s) pour ${newU}/`);

// ---- Vérification des liens internes ----
const missing = new Set();
const leftovers = new Set();
const exists = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]).slice(base.length) || '/';
  const p = join(dist, clean);
  if (clean.endsWith('/')) return existsSync(join(p, 'index.html'));
  return existsSync(p) || existsSync(join(p, 'index.html')) || existsSync(p + '.html');
};
const check = (url, file) => {
  if (url.startsWith(base + '/') || url === base) {
    if (!exists(url)) missing.add(`${url}  (dans ${file.slice(dist.length)})`);
  } else if (url.startsWith('/') && !url.startsWith('//')) {
    leftovers.add(`${url}  (dans ${file.slice(dist.length)})`);
  }
};
for (const file of walk(dist).filter((f) => f.endsWith('.html'))) {
  const s = readFileSync(file, 'utf8');
  for (const m of s.matchAll(/\s(?:href|src|action|poster)=["']([^"']+)["']/g)) check(m[1], file);
  for (const m of s.matchAll(/\s(?:srcset|imagesrcset)=["']([^"']+)["']/g))
    for (const part of m[1].split(',')) check(part.trim().split(/\s+/)[0], file);
  if (s.includes(oldO)) leftovers.add(`ancienne origine ${oldO}  (dans ${file.slice(dist.length)})`);
}
if (leftovers.size) {
  console.error(`✗ ${leftovers.size} chemin(s) non adapté(s) :\n  ` + [...leftovers].slice(0, 20).join('\n  '));
}
if (missing.size) {
  console.error(`✗ ${missing.size} lien(s) interne(s) cassé(s) :\n  ` + [...missing].slice(0, 20).join('\n  '));
}
if (leftovers.size || missing.size) process.exit(1);
console.log('✓ Tous les liens internes pointent vers un fichier existant');
