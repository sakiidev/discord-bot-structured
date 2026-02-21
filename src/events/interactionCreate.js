module.exports = {
    name: 'interactionCreate',
    async execute(interaction) {
        // Comandos de barra
        if (interaction.isChatInputCommand()) {
            const command = interaction.client.commands.get(interaction.commandName);
            
            if (!command) {
                console.error(`Comando não encontrado: ${interaction.commandName}`);
                return;
            }
            
            try {
                await command.execute(interaction);
                console.log(`✅ Comando executado: /${interaction.commandName} por ${interaction.user.tag}`);
            } catch (error) {
                console.error(`❌ Erro no comando /${interaction.commandName}:`, error);
                
                const errorMessage = 'Ocorreu um erro ao executar este comando!';
                
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: errorMessage, ephemeral: true });
                } else {
                    await interaction.reply({ content: errorMessage, ephemeral: true });
                }
            }
        }
        
        // Botões
        if (interaction.isButton()) {
            const { customId } = interaction;
            
            if (customId.startsWith('exemplo_')) {
                const categoria = customId.replace('exemplo_', '');
                const command = interaction.client.commands.get('exemplo');
                
                if (command) {
                    // Simular opção de categoria
                    interaction.options = {
                        getString: () => categoria
                    };
                    await command.execute(interaction);
                }
            }
        }
    }
};
