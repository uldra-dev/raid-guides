// Turns every "<Raid>/<Boss>/<boss>.md" into a card. Writes cards.mjs and public/maps/.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const ROLES = { tank: /^TANKS?\b/i, healer: /^HEALERS?\b/i, melee: /^MELEE\b/i, range: /^RANGED?\b/i };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dirs = (p) => readdirSync(p, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('.')).map((d) => d.name);

export function parseGuide(md, file) {
  const block = md.match(/^```[^\n]*\n([\s\S]*?)^```/m)?.[1];
  if (!block) throw new Error(`${file}: no code block with the Discord text`);
  const raid = md.match(/^# .*\(([^,)]+)/)?.[1].trim();
  const title = block.match(/^# (.+)$/m)?.[1].trim();
  if (!raid || !title) throw new Error(`${file}: needs "# Boss (Raid, 10-man)" on top and "# BOSS" in the block`);
  const [intro, ...parts] = block.replace(/^# .+\n/m, '').split(/^(?=## )/m).map((s) => s.trim());
  const out = { everyone: [intro], tank: [], healer: [], melee: [], range: [] };
  for (const part of parts) {
    const heading = part.slice(3).split('\n')[0];
    out[Object.keys(ROLES).find((r) => ROLES[r].test(heading)) ?? 'everyone'].push(part);
  }
  const views = {};
  for (const [k, v] of Object.entries(out)) {
    views[k] = v.filter(Boolean).join('\n\n');
    if (!views[k]) throw new Error(`${file}: no text for "${k}"`);
    if (views[k].length > 4096) throw new Error(`${file}: "${k}" is over Discord's 4096 characters`);
  }
  return { raid, title, views };
}

export function build(root = join(here, '..'), outDir = here) {
  const raids = {};
  const maps = join(outDir, 'public', 'maps');
  rmSync(maps, { recursive: true, force: true });
  mkdirSync(maps, { recursive: true });
  for (const r of dirs(root)) for (const b of dirs(join(root, r))) {
    const names = [b.toLowerCase(), b.toLowerCase().replace(/ /g, '_'), slug(b)];
    const file = names.map((n) => join(root, r, b, `${n}.md`)).find((f) => existsSync(f));
    if (!file) continue;
    const { raid, title, views } = parseGuide(readFileSync(file, 'utf8').replace(/\r\n/g, '\n'), file);
    const id = `${slug(r)}/${slug(b)}`;
    const png = file.replace(/\.md$/, '_map.png');
    let map = null;
    if (existsSync(png)) {
      // The hash in the name makes Discord load a changed map instead of its cached copy.
      map = `${slug(r)}-${slug(b)}-${createHash('sha256').update(readFileSync(png)).digest('hex').slice(0, 8)}.png`;
      copyFileSync(png, join(maps, map));
    }
    (raids[slug(r)] ??= { name: raid, bosses: {} }).bosses[id] = { name: b, title, map, views };
  }
  for (const [id, r] of Object.entries(raids)) {
    if (Object.keys(r.bosses).length > 25) throw new Error(`${id}: Discord allows 25 buttons per card`);
  }
  writeFileSync(join(outDir, 'cards.mjs'), `// Made by build.mjs. Do not edit.\nexport default ${JSON.stringify(raids, null, 1)};\n`);
  return raids;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  for (const r of Object.values(build())) {
    console.log(`${r.name}: ${Object.values(r.bosses).map((b) => b.name + (b.map ? '' : ' (no map)')).join(', ')}`);
  }
}
