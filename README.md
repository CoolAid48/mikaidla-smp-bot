# MikAidla SMP Bot

#### Source code for my private Discord bot for managing the **MikAidla SMP** community server.

The **MikAidla SMP** is a private Minecraft server co-owned by [CoolAid48](https://www.twitch.tv/coolaid48) and [MsMikayla62](https://www.twitch.tv/msmikayla62)

## Features

- **Auto-role on join**: assigns a role when new members join the SMP Discord server.
- **Welcome message**: posts a welcome message in the SMP welcome channel.
- **Whitelist reaction DM flow**: when a ✅ reaction is used in a valid whitelist channel, the original message author receives a DM with whitelist/server info.
- **DM deduplication**: tracks users already messaged and approved for whitelist in `src/whitelistedUsers.json`.
- **Status rotation**: rotates the bot's presence activity.

## Project structure

- `src/index.js` – app bootstrap and wiring.
- `src/events/` – Discord event handlers.
- `src/features/statusRotation.js` – status/presence rotation setup.
- `src/features/whitelistReactions.js` – whitelist reaction listener + persistence logic.
