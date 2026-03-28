const { ActivityType } = require('discord.js');

const statuses = [
    {
        name: 'twitch.tv/caseoh_',
        type: ActivityType.Watching
    },
    {
        name: 'twitch.tv/coolaid48',
        type: ActivityType.Watching
    },
    {
        name: 'twitch.tv/msmikayla62',
        type: ActivityType.Watching
    }
];

function setupStatusRotation(client) {
    const setRandomStatus = () => {
        if (!client.user || statuses.length === 0) return;

        const randomIndex = Math.floor(Math.random() * statuses.length);
        client.user.setActivity(statuses[randomIndex]);
    };

    setRandomStatus();
    setInterval(setRandomStatus, 60000);
}

module.exports = { setupStatusRotation };