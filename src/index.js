require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { registerEvents } = require('./events/registerEvents');
const { setupStatusRotation } = require('./features/statusRotation.js');
const { setupWhitelistReactions } = require('./features/whitelistReactions');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.GuildMessageReactions
    ]
});

client.once('clientReady', () => {
    console.log(`✅ Started ${client.user.username}!`);
});

registerEvents(client);
setupStatusRotation(client);
setupWhitelistReactions(client);

client.login(process.env.BOT_TOKEN);