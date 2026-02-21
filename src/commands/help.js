const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Mostra a lista de comandos disponíveis')
        .addStringOption(option =>
            option.setName('comando')
                .setDescription('Comando específico para ver detalhes')
                .setRequired(false)),
    
    async execute(interaction) {
        const { client, options } = interaction;
        const commandName = options.getString('comando');
        
        // Embed base
        const embed = new EmbedBuilder()
            .setColor(client.config.colors.primary)
            .setTimestamp()
            .setFooter({ 
                text: `Solicitado por ${interaction.user.tag}`,
                iconURL: interaction.user.displayAvatarURL()
            });
        
        // Se um comando específico foi solicitado
        if (commandName) {
            const command = client.commands.get(commandName);
            
            if (!command) {
                return interaction.reply({
                    content: `${client.config.emojis.error} Comando \`${commandName}\` não encontrado!`,
                    ephemeral: true
                });
            }
            
            embed.setTitle(`${client.config.emojis.help} Ajuda: /${command.data.name}`)
                .setDescription(command.data.description || 'Sem descrição')
                .addFields(
                    { name: '📝 Uso', value: `\`/${command.data.name}\``, inline: true },
                    { name: '🔧 Opções', value: String(command.data.options?.length || 0), inline: true }
                );
            
            if (command.data.options?.length > 0) {
                let optionsText = '';
                command.data.options.forEach(opt => {
                    optionsText += `• \`${opt.name}\`: ${opt.description}\n`;
                });
                embed.addFields({ name: '📋 Opções disponíveis', value: optionsText });
            }
            
        } else {
            // Listar todos os comandos
            const commands = Array.from(client.commands.values());
            
            embed.setTitle(`${client.config.emojis.help} Comandos Disponíveis`)
                .setDescription(`Olá ${interaction.user}! Aqui estão todos os comandos que eu possuo:`);
            
            // Agrupar comandos por categoria (se tiver)
            const categorized = {};
            commands.forEach(cmd => {
                const category = cmd.category || 'Geral';
                if (!categorized[category]) categorized[category] = [];
                categorized[category].push(cmd);
            });
            
            for (const [category, cmds] of Object.entries(categorized)) {
                let value = '';
                cmds.forEach(cmd => {
                    value += `\`/${cmd.data.name}\` - ${cmd.data.description}\n`;
                });
                embed.addFields({ name: `📁 ${category}`, value });
            }
            
            embed.addFields({
                name: '🔍 Detalhes',
                value: `Use \`/help [comando]\` para ver detalhes de um comando específico.`
            });
        }
        
        await interaction.reply({ embeds: [embed] });
    },
    
    category: 'Utilidades'
};
