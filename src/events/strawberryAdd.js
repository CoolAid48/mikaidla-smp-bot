module.exports = {
    name: 'guildMemberAdd',
    async execute(member) {
        try {
            const roleId = '1341831306316611674';

            const welcomeRole = member.guild.roles.cache.get(roleId);
            if (!welcomeRole) {
                console.error(`⚠️ Role with ID ${roleId} not found in guild "${member.guild.name}".`);
                return;
            }

            await member.roles.add(roleId);
            console.log(`✅ Added role ${welcomeRole.name} to ${member.user.tag}`);

        } catch (err) {
            console.error("❌ Error in strawberryAdd event:", err);
        }
    }
};