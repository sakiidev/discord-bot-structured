const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Responde com Pong!'),
    
    async execute(interaction) {
        const { client } = interaction;
        const sent = await interaction.reply({ 
            content: '🏓 Calculando ping...', 
            fetchReply: true 
        });
        
        const embed = new EmbedBuilder()
            .setColor(client.config.colors.success)
            .setTitle(`${client.config.emojis.ping} Pong!`)
            .addFields(
                { name: '📡 Latência', value: `${sent.createdTimestamp - interaction.createdTimestamp}ms`, inline: true },
                { name: '💓 API', value: `${Math.round(client.ws.ping)}ms`, inline: true }
            )
            .setTimestamp();
        
        await interaction.editReply({ content: null, embeds: [embed] });
    },
    
    category: 'Utilidades'
};
