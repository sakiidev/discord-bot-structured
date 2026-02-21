module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        console.log(`✅ Bot logado como ${client.user.tag}`);
        
        // Status do bot
        client.user.setPresence({
            activities: [{ 
                name: `${client.commands.size} comandos | /help`, 
                type: 3 // 3 = WATCHING
            }],
            status: 'online'
        });
        
        console.log(`📊 Servidores: ${client.guilds.cache.size}`);
        console.log(`👥 Usuários: ${client.users.cache.size}`);
    }
};
