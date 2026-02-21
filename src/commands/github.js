const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('github')
        .setDescription('Mostra o link do GitHub do projeto'),
    
    async execute(interaction) {
        const { client } = interaction;
        
        const embed = new EmbedBuilder()
            .setColor(client.config.colors.primary)
            .setTitle(`${client.config.emojis.github} Projeto no GitHub`)
            .setDescription('Este bot foi desenvolvido com uma estrutura organizada e profissional!')
            .addFields(
                { name: '📁 Repositório', value: '[Clique aqui para acessar](' + client.config.links.github + ')', inline: true },
                { name: '⭐ Estrelas', value: 'Ajude dando uma estrela! ⭐', inline: true },
                { name: '📋 Licença', value: 'MIT', inline: true },
                { name: '📦 Estrutura', value: '```\n📁 src\n├── 📁 commands\n├── 📁 events\n├── 📁 handlers\n├── 📁 utils\n└── 📄 index.js\n```' },
                { name: '🚀 Tecnologias', value: '• Discord.js v14\n• Node.js\n• dotenv\n• Modular' }
            )
            .setImage('https://opengraph.githubassets.com/1/github/github')
            .setTimestamp();
        
        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setLabel('Ver no GitHub')
                    .setStyle(ButtonStyle.Link)
                    .setURL(client.config.links.github)
                    .setEmoji('🔗'),
                new ButtonBuilder()
                    .setLabel('Convidar Bot')
                    .setStyle(ButtonStyle.Link)
                    .setURL(client.config.links.invite)
                    .setEmoji('🤖')
            );
        
        await interaction.reply({ embeds: [embed], components: [row] });
    },
    
    category: 'Informação'
};
