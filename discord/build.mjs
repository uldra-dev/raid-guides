// Turns "<Raid>/<Boss>/<name>_guide.md" into a card, for the bosses in published.txt. Writes cards.mjs and public/maps/.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(here, '..');
const ROLES = { tank: /^TANKS?\b/i, healer: /^HEALERS?\b/i, melee: /^MELEE\b/i, range: /^RANGED?\b/i };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dirs = (p) => readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('.')).map((d) => d.name);

export function parseGuide(md, file) {
  const text = md.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  const title = text.match(/^# (.+)\n/)?.[1].trim();
  if (!title) throw new Error(`${file}: the first line must be "# BOSS NAME"`);
  const [intro, ...parts] = text.replace(/^# .+\n/, '').split(/^(?=## )/m).map((s) => s.trim());
  const out = { everyone: [intro], tank: [], healer: [], melee: [], range: [] };
  for (const part of parts) {
    // "RANGE & HEALERS" goes to both roles.
    const names = part.slice(3).split('\n')[0].split(/[&,/+]|\band\b/i).map((s) => s.trim());
    const roles = Object.keys(ROLES).filter((r) => names.some((n) => ROLES[r].test(n)));
    for (const k of roles.length ? roles : ['everyone']) out[k].push(part);
  }
  const views = {};
  for (const [k, v] of Object.entries(out)) {
    // "everyone" comes first, so a role without its own section can fall back to it.
    views[k] = v.filter(Boolean).join('\n\n') || views.everyone;
    if (!views[k]) throw new Error(`${file}: no text for "${k}"`);
    if (views[k].length > 4096) throw new Error(`${file}: "${k}" is over Discord's 4096 characters`);
  }
  return { title, views };
}

// Every boss folder that holds a guide: { 'Barrows Deeps/1_Chillhowl': <path of the guide file> }
export function findGuides(root = projectRoot) {
  const found = {};
  for (const r of dirs(root)) for (const b of dirs(join(root, r))) {
    const files = readdirSync(join(root, r, b)).filter((f) => f.endsWith('_guide.md'));
    if (files.length > 1) throw new Error(`${r}/${b}: more than one _guide.md file`);
    if (files.length) found[`${r}/${b}`] = join(root, r, b, files[0]);
  }
  return found;
}

export const readPublished = (file = join(here, 'published.txt')) =>
  readFileSync(file, 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));

export function build({ root = projectRoot, outDir = here, published = readPublished() } = {}) {
  const guides = findGuides(root);
  const unknown = published.filter((p) => !Object.hasOwn(guides, p));
  if (unknown.length) throw new Error(`published.txt: no guide for "${unknown.join('", "')}". Known: ${Object.keys(guides).join(', ')}`);
  const raids = {};
  const maps = join(outDir, 'public', 'maps');
  rmSync(maps, { recursive: true, force: true });
  mkdirSync(maps, { recursive: true });
  for (const [path, file] of Object.entries(guides)) {
    if (!published.includes(path)) continue;
    const [r, b] = path.split('/');
    const { title, views } = parseGuide(readFileSync(file, 'utf8'), file);
    const name = b.replace(/^\d+_/, ''); // "7_Ravus and Darlissa": the number only sorts the folders
    const id = `${slug(r)}/${slug(name)}`;
    const png = file.replace(/_guide\.md$/, '_map.png');
    let map = null;
    if (existsSync(png)) {
      // The hash in the name makes Discord load a changed map instead of its cached copy.
      map = `${slug(r)}-${slug(name)}-${createHash('sha256').update(readFileSync(png)).digest('hex').slice(0, 8)}.png`;
      copyFileSync(png, join(maps, map));
    }
    (raids[slug(r)] ??= { name: r, bosses: {} }).bosses[id] = { name, path, title, map, views };
  }
  for (const [id, r] of Object.entries(raids)) {
    if (Object.keys(r.bosses).length > 25) throw new Error(`${id}: Discord allows 25 buttons per card`);
  }
  writeFileSync(join(outDir, 'cards.mjs'), `// Made by build.mjs. Do not edit.\nexport default ${JSON.stringify(raids, null, 1)};\n`);
  return raids;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const raids = Object.values(build());
  if (!raids.length) console.log('No boss in published.txt, so the bot has no cards.');
  for (const r of raids) {
    console.log(`${r.name}: ${Object.values(r.bosses).map((b) => b.name + (b.map ? '' : ' (no map)')).join(', ')}`);
  }
}
