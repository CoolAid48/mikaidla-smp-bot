const fs = require('fs');
const path = require('path');

function registerEvents(client) {
    const eventsPath = path.join(__dirname);
    const eventFiles = fs
        .readdirSync(eventsPath)
        .filter((file) => file.endsWith('.js') && file !== 'registerEvents.js');

    client.events = new Map();

    for (const file of eventFiles) {
        const event = require(path.join(eventsPath, file));

        if (!event?.name || typeof event.execute !== 'function') {
            console.warn(`⚠️ Skipping invalid event module: ${file}`);
            continue;
        }

        client.events.set(`${event.name}:${file}`, event);
        client.on(event.name, (...args) => event.execute(...args));
    }

    console.log(`Loaded ${client.events.size} event handler(s).`);
}

module.exports = { registerEvents };