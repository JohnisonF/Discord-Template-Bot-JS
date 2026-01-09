const util = require('node:util');
const logger = require('./logger');
const { Client, Events, GatewayIntentBits, REST } = require('discord.js');
const { interactionCreate, messageCreate } = require('./eventFunctions');
const registerCommands = require('./registerCommands');
require('dotenv').config();

// Instancia a API Rest do discord.js
const rest = new REST({version: "10"}).setToken(process.env.DISCORD_TOKEN);

// Cria uma instância do cliente do Discord.js com base em suas preferências
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.DirectMessages,
  ],
});

client.on(Events.MessageCreate, messageCreate); // Evento de criação de mensagem Discord.js
client.on(Events.InteractionCreate, function (interaction) { interactionCreate(interaction, client) }); // Evento de interação do usuário
  
client.once(Events.ClientReady, (e) => {
  const guildIds = client.guilds.cache.map(g => g.id);
  registerCommands(client, guildIds, rest) // Chama a função que registra os comandos

  logger.info(`O bot '${client.user.username}' foi iniciado em ${client.guilds.cache.size} servidores.`);
});

client.on('raw', async (e) => {
  // Para verificar os dados caso o bot veja alguma alteração em seu servidor e mude as configurações do pacote pino
  // Este "util" do node gera códigos ANSI que deixa melhor a visualização no terminal
  
  // logger.debug(  
    // util.inspect(e, {
    //   colors: true,
    //   depth: null,
    //   compact: false
    // })
  //)
});

// Inicie o cliente do Discord.js
client.login(process.env.DISCORD_TOKEN);
