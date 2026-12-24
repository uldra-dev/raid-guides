// Answers Discord clicks. Boss button: opens a private card. Role button: changes that card.
import raids from './cards.mjs';
import { bossCard } from './cards_ui.mjs';

const EPHEMERAL = 64;
const hex = (s) => Uint8Array.from(s.match(/../g) ?? [], (b) => parseInt(b, 16));

async function signed(request, body, publicKey) {
  try {
    const key = await crypto.subtle.importKey('raw', hex(publicKey), { name: 'Ed25519' }, false, ['verify']);
    const data = new TextEncoder().encode(request.headers.get('X-Signature-Timestamp') + body);
    return await crypto.subtle.verify({ name: 'Ed25519' }, key, hex(request.headers.get('X-Signature-Ed25519') ?? ''), data);
  } catch {
    return false;
  }
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Raid guides bot');
    const body = await request.text();
    if (!(await signed(request, body, env.DISCORD_PUBLIC_KEY))) return new Response('bad signature', { status: 401 });
    const click = JSON.parse(body);
    if (click.type === 1) return Response.json({ type: 1 });

    const [kind, id = '', view = 'everyone'] = (click.data?.custom_id ?? '').split(':');
    const boss = raids[id.split('/')[0]]?.bosses[id];
    if (!boss?.views[view]) {
      return Response.json({ type: 4, data: { flags: EPHEMERAL, content: 'This guide is gone. Open the boss again from the raid card.' } });
    }
    const card = bossCard(id, boss, view, new URL(request.url).origin);
    return Response.json(kind === 'v' ? { type: 7, data: card } : { type: 4, data: { ...card, flags: EPHEMERAL } });
  },
};
