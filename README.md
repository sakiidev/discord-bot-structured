# 🤖 Discord Bot Estruturado

Um bot do Discord profissional com estrutura modular e organizada.

## 📁 Estrutura do Projeto

```

📁 discord-bot-structured/
├── 📁 config/
│   └── config.js           # Configurações do bot
├── 📁 src/
│   ├── 📁 commands/         # Comandos do bot
│   │   ├── help.js
│   │   ├── exemplo.js
│   │   ├── ping.js
│   │   ├── info.js
│   │   └── github.js
│   ├── 📁 events/           # Eventos do Discord
│   │   ├── ready.js
│   │   ├── interactionCreate.js
│   │   └── guildCreate.js
│   ├── 📁 handlers/         # Handlers
│   │   ├── commandHandler.js
│   │   └── eventHandler.js
│   ├── 📁 utils/            # Utilitários
│   │   └── deploy-commands.js
│   └── index.js             # Arquivo principal
├── .env                     # Variáveis de ambiente
├── package.json
└── README.md

```

## 🚀 Comandos Disponíveis

- `/help` - Mostra lista de comandos
- `/exemplo` - Exemplos de uso
- `/ping` - Verifica latência
- `/info` - Informações do bot
- `/github` - Link do repositório

## ⚙️ Instalação

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Configure o arquivo `.env`
4. Registre os comandos: `npm run deploy-commands`
5. Inicie o bot: `npm start`

## 📝 Licença

MIT
