// node discord/test.mjs : builds the real guides and sends signed clicks through the worker.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { build } from './build.mjs';
import { raidCard, ROLES } from './cards_ui.mjs';

const raids = build();
const { default: worker } = await import('./worker.mjs');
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

let n = 0;
const headings = { tank: /^## TANK/m, healer: /^## HEALER/m, melee: /^## MELEE/m, range: /^## RANGE/m };
for (const raid of Object.values(raids)) {
  for (const b of raidCard(raid).components.flatMap((r) => r.components)) {
    const open = await click(b.custom_id);
    assert.equal(open.type, 4);
    assert.equal(open.data.flags, 64, 'boss card must be private');
    const image = open.data.embeds[0].image;
    if (image) assert.ok(existsSync(new URL(`./public${new URL(image.url).pathname}`, import.meta.url)), 'map file exists');
    const buttons = open.data.components[0].components;
    assert.ok(buttons.every((x) => x.custom_id.length <= 100));
    for (const [role] of ROLES) {
      const view = await click(buttons.find((x) => x.custom_id.endsWith(`:${role}`)).custom_id);
      assert.equal(view.type, 7);
      const text = view.data.embeds[0].description;
      for (const [other, re] of Object.entries(headings)) assert.equal(re.test(text), other === role, `${role} view vs ${other}`);
    }
    n++;
  }
}
assert.ok(n > 0, 'at least one guide');
console.log(`ok: ${n} boss card(s), all roles`);
