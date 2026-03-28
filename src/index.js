require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client, ActivityType, GatewayIntentBits } = require('discord.js');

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

// Handler

client.events = new Map();

// Load event file for SMP Discord
const guildMemberAddEvent = require('./events/guildMemberAdd');
client.events.set(guildMemberAddEvent.name, guildMemberAddEvent);

client.on(guildMemberAddEvent.name, (member) => {
    guildMemberAddEvent.execute(member);
});

// Load event file for Mikayla's Discord
const strawberryAddEvent = require('./events/strawberryAdd');
client.events.set(strawberryAddEvent.name, strawberryAddEvent);

client.on(strawberryAddEvent.name, (member) => {
    strawberryAddEvent.execute(member);
});


 let status = [
  {
    name: 'twitch.tv/caseoh_',
    type: ActivityType.Watching,
  }
];

setInterval(() => {
  let random = Math.floor(Math.random() * status.length);
  client.user.setActivity(status[random]);
}, 60000);

// Whitelist Logic

const TARGET_CHANNEL_IDS = ["1410423355349270568", "1409220927836917860", '1327094391738994748']; // Last ID is for #bot-testing
const whitelistedFile = path.join(__dirname, 'whitelistedUsers.json');

let whitelistedUsers = new Set();
if (fs.existsSync(whitelistedFile)) {
    try {
        const data = JSON.parse(fs.readFileSync(whitelistedFile, 'utf8'));
        whitelistedUsers = new Set(data);
        console.log(`Loaded ${whitelistedUsers.size} already DMed users.`);
    } catch (err) {
        console.error("Failed to load whitelistedUsers.json:", err);
    }
}

client.on('messageReactionAdd', async (reaction, user) => {
    try {
        if (reaction.partial) await reaction.fetch();

        if (!TARGET_CHANNEL_IDS.includes(reaction.message.channel.id)) return;

        if (reaction.emoji.name === '✅') {
            const messageAuthor = reaction.message.author;
            if (messageAuthor.bot) return;

           if (whitelistedUsers.has(messageAuthor.id)) {
                console.log(`Already DMed ${messageAuthor.tag}, skipping.`);
                return;
            }

            await messageAuthor.send(
                `# Hey <@${messageAuthor.id}> 👋 \n## Welcome to the **MikAidla SMP**! \n## To complete the whitelist process, join the [SMP Discord Server!](https://discord.gg/rnctfvk6jB)`
            );

            console.log(`DM sent to ${messageAuthor.tag}`);

            whitelistedUsers.add(messageAuthor.id);
            fs.writeFileSync(whitelistedFile, JSON.stringify([...whitelistedUsers], null, 2));
        }
    } catch (err) {
        console.error('Error handling reaction:', err);
    }
});

client.login(process.env.BOT_TOKEN);