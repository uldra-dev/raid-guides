// Posts one card per raid in a channel, or updates the cards it posted before.
// node --env-file=discord/.env discord/post.mjs <channel id>
import { build } from './build.mjs';
import { raidCard } from './cards_ui.mjs';

const channel = process.argv[2];
const token = process.env.DISCORD_TOKEN;
if (!/^\d+$/.test(channel ?? '') || !token) {
  console.error('Needs a channel id and DISCORD_TOKEN in discord/.env');
  process.exit(1);
}

async function api(method, path, body) {
  const res = await fetch(`https://discord.com/api/v10${path}`, {
    method,
    body: body && JSON.stringify(body),
    headers: { Authorization: `Bot ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'DiscordBot (https://discord.com, 1.0)' },
  });
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

const me = await api('GET', '/users/@me');
const mine = (await api('GET', `/channels/${channel}/messages?limit=100`)).filter((m) => m.author.id === me.id);
for (const [id, raid] of Object.entries(build())) {
  const old = mine.find((m) => m.components?.some((r) => r.components?.some((c) => c.custom_id?.startsWith(`b:${id}/`))));
  await api(old ? 'PATCH' : 'POST', `/channels/${channel}/messages${old ? `/${old.id}` : ''}`, raidCard(raid));
  console.log(`${raid.name}: ${old ? 'updated' : 'posted'}`);
}
