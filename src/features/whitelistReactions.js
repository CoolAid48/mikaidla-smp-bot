const fs = require('fs');
const path = require('path');

const TARGET_CHANNEL_IDS = [
    '1410423355349270568',
    '1409220927836917860',
    '1327094391738994748'
];

const whitelistedFile = path.join(__dirname, '..', 'whitelistedUsers.json');

function loadWhitelistedUsers() {
    if (!fs.existsSync(whitelistedFile)) {
        return new Set();
    }

    try {
        const data = JSON.parse(fs.readFileSync(whitelistedFile, 'utf8'));
        return new Set(data);
    } catch (err) {
        console.error('Failed to load whitelistedUsers.json:', err);
        return new Set();
    }
}

function persistWhitelistedUsers(whitelistedUsers) {
    fs.writeFileSync(whitelistedFile, JSON.stringify([...whitelistedUsers], null, 2));
}

function setupWhitelistReactions(client) {
    const whitelistedUsers = loadWhitelistedUsers();
    console.log(`Loaded ${whitelistedUsers.size} already DMed users.`);

    client.on('messageReactionAdd', async (reaction) => {
        try {
            if (reaction.partial) await reaction.fetch();

            if (!TARGET_CHANNEL_IDS.includes(reaction.message.channel.id)) return;
            if (reaction.emoji.name !== '✅') return;

            const messageAuthor = reaction.message.author;
            if (!messageAuthor || messageAuthor.bot) return;

            if (whitelistedUsers.has(messageAuthor.id)) {
                console.log(`Already DMed ${messageAuthor.tag}, skipping.`);
                return;
            }

            await messageAuthor.send(
                `# Hey <@${messageAuthor.id}> 👋 \n## Welcome to the **MikAidla SMP**! \n## To complete the whitelist process, join the [SMP Discord Server!](https://discord.gg/rnctfvk6jB)`
            );

            whitelistedUsers.add(messageAuthor.id);
            persistWhitelistedUsers(whitelistedUsers);
            console.log(`DM sent to ${messageAuthor.tag}`);
        } catch (err) {
            console.error('Error handling reaction:', err);
        }
    });
}

module.exports = { setupWhitelistReactions };