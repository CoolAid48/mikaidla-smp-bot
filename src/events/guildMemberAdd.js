module.exports = {
    name: 'guildMemberAdd',
    async execute(member) {
        try {
            const roleId = '1408283580014137476';

            const welcomeRole = member.guild.roles.cache.get(roleId);
            if (!welcomeRole) {
                console.error(`⚠️ Role with ID ${roleId} not found in guild "${member.guild.name}".`);
                return;
            }

            await member.roles.add(roleId);
            console.log(`✅ Added role ${welcomeRole.name} to ${member.user.tag}`);

            const channelId = '1408856367900524697';
            const welcomeChannel = member.guild.channels.cache.get(channelId);

            if (welcomeChannel && welcomeChannel.isTextBased()) {
                welcomeChannel.send(`Welcome ${member.user} to the **MikAidla SMP**! Remember to check the Minecraft server rules and info!`);
            } else {
                console.error("⚠️ Welcome channel not found or not text-based!");
            }

        } catch (err) {
            console.error("❌ Error in guildMemberAdd event:", err);
        }
    }
};