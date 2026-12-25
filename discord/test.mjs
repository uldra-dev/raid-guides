// node discord/test.mjs : builds every guide into a temporary folder and sends signed clicks through the worker.
// It never writes into discord/, so a draft cannot end up in the next deploy.
import assert from 'node:assert/strict';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, findGuides, parseGuide, readPublished } from './build.mjs';
import { raidCard, ROLES } from './cards_ui.mjs';

// Parsing: two roles in one heading, and a role without its own section.
const { title, views } = parseGuide('# BOSS\r\nIntro\r\n## PHASE\r\nAll\r\n## TANKS\r\nT\r\n## RANGE & HEALERS\r\nRH\r\n', 'x');
assert.equal(title, 'BOSS');
assert.deepEqual(views, {
  everyone: 'Intro\n\n## PHASE\nAll',
  tank: '## TANKS\nT',
  healer: '## RANGE & HEALERS\nRH',
  melee: 'Intro\n\n## PHASE\nAll',
  range: '## RANGE & HEALERS\nRH',
});
assert.throws(() => parseGuide('no title\n', 'x'), /first line/);
assert.throws(() => parseGuide(`# BOSS\nIntro\n## TANKS\n${'a'.repeat(4096)}\n`, 'x'), /4096/);

const out = mkdtempSync(join(tmpdir(), 'raid-cards-'));
try {
  // Only bosses on the list go out, and a typo in the list stops the build.
  const guides = findGuides();
  const all = Object.keys(guides);
  assert.ok(all.length > 0, 'at least one guide');
  const names = (raids) => Object.values(raids).flatMap((r) => Object.values(r.bosses).map((b) => b.path));
  assert.deepEqual(names(build({ outDir: out, published: [] })), []);
  assert.deepEqual(names(build({ outDir: out, published: [all[0]] })), [all[0]]);
  assert.equal(readdirSync(join(out, 'public', 'maps')).length, 1, 'only the map of the published boss');
  assert.throws(() => build({ outDir: out, published: ['Nope/Nope'] }), /no guide for "Nope\/Nope"/);
  assert.deepEqual(names(build({ outDir: out })).sort(), readPublished().sort(), 'the real list works');

  const raids = build({ outDir: out, published: all });
  assert.deepEqual(names(raids), all, 'one card per guide');
  for (const f of ['worker.mjs', 'cards_ui.mjs']) copyFileSync(new URL(f, import.meta.url), join(out, f));
  const { default: worker } = await import(pathToFileURL(join(out, 'worker.mjs')).href);
  const { publicKey, privateKey } = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
  const toHex = (b) => Buffer.from(b).toString('hex');
  const env = { DISCORD_PUBLIC_KEY: toHex(await crypto.subtle.exportKey('raw', publicKey)) };

  async function send(payload, tamper = '') {
    const body = JSON.stringify(payload);
    const ts = '1766600000';
    const sig = toHex(await crypto.subtle.sign('Ed25519', privateKey, new TextEncoder().encode(ts + body)));
    const headers = { 'X-Signature-Ed25519': sig, 'X-Signature-Timestamp': ts };
    return worker.fetch(new Request('https://bot.test/', { method: 'POST', body: body + tamper, headers }), env);
  }
  const click = async (custom_id) => (await send({ type: 3, data: { custom_id } })).json();

  assert.deepEqual(await (await send({ type: 1 })).json(), { type: 1 });
  assert.equal((await send({ type: 1 }, ' ')).status, 401, 'changed body is refused');
  assert.equal((await worker.fetch(new Request('https://bot.test/', { method: 'POST', body: '{}' }), env)).status, 401, 'unsigned is refused');
  assert.equal((await click('b:nope/nope')).data.flags, 64);

  const word = { tank: /\bTANKS?\b/, healer: /\bHEALERS?\b/, melee: /\bMELEE\b/, range: /\bRANGED?\b/ };
  for (const raid of Object.values(raids)) {
    for (const b of raidCard(raid).components.flatMap((r) => r.components)) {
      const open = await click(b.custom_id);
      assert.equal(open.type, 4);
      assert.equal(open.data.flags, 64, 'boss card must be private');
      const { image, description: everyone } = open.data.embeds[0];
      assert.ok(image, `${b.label}: has a map`);
      assert.ok(existsSync(join(out, 'public', new URL(image.url).pathname)), 'map file exists');
      const buttons = open.data.components[0].components;
      assert.ok(buttons.every((x) => x.custom_id.length <= 100));

      const shown = [everyone];
      const sizes = [`everyone ${everyone.length}`];
      for (const [role] of ROLES) {
        const view = await click(buttons.find((x) => x.custom_id.endsWith(`:${role}`)).custom_id);
        assert.equal(view.type, 7);
        const text = view.data.embeds[0].description;
        // A role view holds only sections that name the role, or it is the part for everyone.
        if (text !== everyone) for (const h of text.match(/^## .+/gm)) assert.match(h, word[role], `${b.label}: ${role} view`);
        shown.push(text);
        sizes.push(`${role} ${text === everyone ? '= everyone' : text.length}`);
      }
      assert.ok(shown.every((t) => t.length <= 4096), `${b.label}: under Discord's limit`);
      // Every line of the guide file must show up in some view.
      const lines = new Set(shown.join('\n').split('\n').map((l) => l.trim()));
      const guide = readFileSync(guides[Object.values(raid.bosses).find((x) => x.name === b.label).path], 'utf8').split(/\r?\n/).slice(1).map((l) => l.trim());
      assert.deepEqual(guide.filter((l) => l && !lines.has(l)), [], `${b.label}: lost lines`);
      console.log(`${b.label}: ${sizes.join(', ')}`);
    }
  }
  console.log(`ok: ${all.length} boss card(s), all roles`);
} finally {
  rmSync(out, { recursive: true, force: true });
}
