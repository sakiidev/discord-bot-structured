require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const CommandHandler = require('./handlers/commandHandler');
const EventHandler = require('./handlers/eventHandler');
const config = require('../config/config');

// Criar cliente do Discord
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Inicializar handlers
client.commands = new Collection();
client.config = config;

const commandHandler = new CommandHandler(client);
const eventHandler = new EventHandler(client);

// Carregar comandos e eventos
commandHandler.loadCommands();
client.commands = commandHandler.getCommands();
eventHandler.loadEvents();

// Login do bot
client.login(process.env.DISCORD_TOKEN);

// Tratamento de erros não capturados
process.on('unhandledRejection', error => {
    console.error('Erro não tratado:', error);
});
