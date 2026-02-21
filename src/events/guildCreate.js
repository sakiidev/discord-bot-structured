const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'guildCreate',
    async execute(guild) {
        console.log(`➕ Entrei no servidor: ${guild.name} (${guild.id})`);
        
        // Procurar canal para mensagem de boas-vindas
        const channel = guild.systemChannel || guild.channels.cache.find(c => c.type === 0);
        
        if (channel) {
            const embed = new EmbedBuilder()
                .setColor(0x57F287)
                .setTitle('👋 Obrigado por me adicionar!')
                .setDescription(`Olá! Sou um bot estruturado com comandos úteis.\nUse \`/help\` para ver todos os comandos!`)
                .addFields(
                    { name: '📚 Comandos', value: '`/help` - Lista de comandos\n`/exemplo` - Exemplos de uso\n`/info` - Informações do bot' },
                    { name: '🔗 Links', value: '[GitHub](https://github.com/sakiidev/discord-bot-structured) | [Invite](https://discord.com/api/oauth2/authorize?client_id=YOUR_CLIENT_ID&permissions=8&scope=bot%20applications.commands)' }
                )
                .setTimestamp();
            
            await channel.send({ embeds: [embed] });
        }
    }
};
