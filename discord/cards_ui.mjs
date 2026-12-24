// Discord message shapes. Used by the worker (private cards) and post.mjs (the raid card).
const COLOR = 0x5aa9e6;
export const ROLES = [['tank', 'Tank', '🛡️'], ['healer', 'Healer', '💚'], ['melee', 'Melee', '⚔️'], ['range', 'Range', '🏹']];
const button = (custom_id, label, style, emoji) => ({ type: 2, custom_id, label, style, ...(emoji && { emoji: { name: emoji } }) });

export function raidCard(raid) {
  // Buttons, not a dropdown: picking the same dropdown entry twice sends no click.
  const buttons = Object.entries(raid.bosses).map(([id, b]) => button(`b:${id}`, b.name, 1));
  const components = [];
  while (buttons.length) components.push({ type: 1, components: buttons.splice(0, 5) });
  return { embeds: [{ title: raid.name, description: 'Pick a boss, then your role. Only you see what opens.', color: COLOR }], components };
}

export function bossCard(id, boss, view, origin) {
  const row = [['everyone', 'Everyone', '📋'], ...ROLES].map(([v, label, emoji]) => button(`v:${id}:${v}`, label, v === view ? 1 : 2, emoji));
  return {
    embeds: [{ title: boss.title, description: boss.views[view], color: COLOR, ...(boss.map && { image: { url: `${origin}/maps/${boss.map}` } }) }],
    components: [{ type: 1, components: row }],
  };
}
