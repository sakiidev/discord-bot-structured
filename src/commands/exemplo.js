const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('exemplo')
        .setDescription('Mostra exemplos de uso dos comandos')
        .addStringOption(option =>
            option.setName('categoria')
                .setDescription('Categoria de exemplos')
                .setRequired(false)
                .addChoices(
                    { name: '📝 Comandos Básicos', value: 'basico' },
                    { name: '🎮 Diversão', value: 'diversao' },
                    { name: '⚙️ Administração', value: 'admin' },
                    { name: '🔧 Utilidades', value: 'util' }
                )),
    
    async execute(interaction) {
        const { client, options } = interaction;
        const categoria = options.getString('categoria') || 'basico';
        
        const embed = new EmbedBuilder()
            .setColor(client.config.colors.primary)
            .setTimestamp()
            .setFooter({ 
                text: `Exemplos para ${interaction.user.tag}`,
                iconURL: interaction.user.displayAvatarURL()
            });
        
        // Botões de exemplo
        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('exemplo_basico')
                    .setLabel('Básico')
                    .setStyle(ButtonStyle.Primary)
                    .setEmoji('📝'),
                new ButtonBuilder()
                    .setCustomId('exemplo_diversao')
                    .setLabel('Diversão')
                    .setStyle(ButtonStyle.Success)
                    .setEmoji('🎮'),
                new ButtonBuilder()
                    .setCustomId('exemplo_admin')
                    .setLabel('Admin')
                    .setStyle(ButtonStyle.Danger)
                    .setEmoji('⚙️'),
                new ButtonBuilder()
                    .setCustomId('exemplo_util')
                    .setLabel('Utilidades')
                    .setStyle(ButtonStyle.Secondary)
                    .setEmoji('🔧')
            );
        
        // Conteúdo baseado na categoria
        switch(categoria) {
            case 'basico':
                embed.setTitle('📝 Exemplos - Comandos Básicos')
                    .setDescription('Aqui estão alguns exemplos de comandos básicos:')
                    .addFields(
                        { name: '🔹 /help', value: 'Mostra ajuda sobre comandos\n`/help` ou `/help ping`' },
                        { name: '🔹 /ping', value: 'Verifica a latência do bot\n`/ping`' },
                        { name: '🔹 /info', value: 'Mostra informações do bot\n`/info`' },
                        { name: '🔹 /github', value: 'Link do repositório\n`/github`' }
                    );
                break;
                
            case 'diversao':
                embed.setTitle('🎮 Exemplos - Comandos de Diversão')
                    .setDescription('Exemplos de comandos para se divertir:')
                    .addFields(
                        { name: '🔹 /avatar', value: 'Mostra seu avatar\n`/avatar @usuario`' },
                        { name: '🔹 /roll', value: 'Rola um dado\n`/roll 20`' },
                        { name: '🔹 /coinflip', value: 'Cara ou coroa\n`/coinflip`' }
                    );
                break;
                
            case 'admin':
                embed.setTitle('⚙️ Exemplos - Comandos de Administração')
                    .setDescription('Exemplos para moderadores:')
                    .addFields(
                        { name: '🔹 /kick', value: 'Expulsa um membro\n`/kick @usuario motivo`' },
                        { name: '🔹 /ban', value: 'Bane um membro\n`/ban @usuario motivo`' },
                        { name: '🔹 /clear', value: 'Limpa mensagens\n`/clear 10`' }
                    );
                break;
                
            case 'util':
                embed.setTitle('🔧 Exemplos - Utilidades')
                    .setDescription('Comandos úteis do dia a dia:')
                    .addFields(
                        { name: '🔹 /reminder', value: 'Cria um lembrete\n`/reminder 10min Beber água`' },
                        { name: '🔹 /poll', value: 'Cria uma enquete\n`/poll "Melhor linguagem?"`' },
                        { name: '🔹 /translate', value: 'Traduz texto\n`/translate pt Olá mundo`' }
                    );
                break;
        }
        
        embed.addFields({
            name: '💡 Dica',
            value: 'Use os botões abaixo para navegar entre as categorias!'
        });
        
        await interaction.reply({ 
            embeds: [embed], 
            components: [row] 
        });
    },
    
    category: 'Utilidades'
};
