const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const os = require('os');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('info')
        .setDescription('Mostra informações do bot'),
    
    async execute(interaction) {
        const { client } = interaction;
        
        const embed = new EmbedBuilder()
            .setColor(client.config.colors.info)
            .setTitle(`${client.config.emojis.info} Informações do Bot`)
            .setThumbnail(client.user.displayAvatarURL())
            .addFields(
                { name: '🤖 Nome', value: client.user.username, inline: true },
                { name: '🆔 ID', value: client.user.id, inline: true },
                { name: '📅 Criado em', value: `<t:${Math.floor(client.user.createdTimestamp / 1000)}:D>`, inline: true },
                { name: '📊 Servidores', value: `${client.guilds.cache.size}`, inline: true },
                { name: '👥 Usuários', value: `${client.users.cache.size}`, inline: true },
                { name: '💻 Node.js', value: process.version, inline: true },
                { name: '📚 Discord.js', value: require('discord.js/package.json').version, inline: true },
                { name: '🖥️ Sistema', value: `${os.type()} ${os.release()}`, inline: true },
                { name: '💾 RAM', value: `${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`, inline: true }
            )
            .setTimestamp();
        
        await interaction.reply({ embeds: [embed] });
    },
    
    category: 'Informação'
};
