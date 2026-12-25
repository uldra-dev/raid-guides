# Discord raid cards

One card per raid in a channel. A boss button opens a private card with the map and the part for everyone. Role buttons show only that role's part.
The text comes from the file ending in `_guide.md` in each `<Raid>/<Boss>/` folder. The map is the `_map.png` with the same start. The raid and boss names on the card are the folder names.
Sections named TANKS, HEALERS, MELEE or RANGE go to that role, everything else to Everyone. `## RANGE & HEALERS` goes to both. A role without its own section shows the part for everyone.

## Which bosses go out
Only the bosses in `published.txt`. The list starts empty, so no draft goes out by accident.
- **Add a boss:** only after the operator verified the guide in game. Write its folder path on a new line, for example `Barrows Deeps/1_Chillhowl`. Then follow "After a new or changed guide" below.
- **Remove a boss:** delete the line and follow the same steps. Was it the last boss of the raid? Then delete the raid card in Discord by hand.
- A name without a guide stops the build, so a typo shows up right away.

## Test
`node discord/test.mjs`
It builds every guide, also the ones not in `published.txt`, into a temporary folder. It changes nothing in `discord/`.

## Set up once (operator)
1. discord.com/developers/applications > New Application. Copy the **Public Key** from General Information into `wrangler.jsonc`. It is not a secret.
2. Bot page > Reset Token. Put it in `discord/.env` as `DISCORD_TOKEN=...`. This one is a secret: never in chat, never in git.
3. OAuth2 > URL Generator > scope `bot`, permissions View Channels, Send Messages, Embed Links, Read Message History. Open the link and add the bot to the server.
4. In the `discord` folder, with a free Cloudflare account: put at least one boss in `published.txt`. Then `npx wrangler login`, then `node build.mjs`, then `npx wrangler deploy`. It prints the bot's web address.
5. General Information > Interactions Endpoint URL: paste that address and save. Discord tests it right away.
6. Right-click the channel > Copy Channel ID (needs Developer Mode). From the project folder: `node --env-file=discord/.env discord/post.mjs <channel id>`.

The maps become public on the bot's web address. Anyone with the exact link can open them.

## After a new or changed guide
In `discord`: `node build.mjs`, then `npx wrangler deploy`. For a new or removed boss also run step 6 again: it updates the old card instead of posting a second one (it looks through the last 100 messages in the channel).
