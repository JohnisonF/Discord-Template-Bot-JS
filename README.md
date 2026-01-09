# Um template para seu bot Discord em Javascript

Este projeto foi feito com o Discord.js com o intuito de ajudar e criar bots de discord de uma forma mais fácil e de forma mais organizada com o uso de 'slash commands'.

# Linguagens e pacotes

Javascript vanilla com os pacotes node: Discord.js, Pino/Pretty, dotenv, nodemon
(Talvez seja necessário instalar alguns pacotes de forma global).

# Comandos

Fiz apenas dois comandos para esse template: `/ping` que mostra o ping e o `/myuser` que mostra as informações do usuário que chamou o comando.

# Tutorial

Abra o terminal na raiz do projeto e use o comando `npm install` para instalar todos os pacotes necessários e depois `npm start` para iniciar o bot após feita a configuração no `.env`.

# Pasta e Arquivos

`index.js`: Arquivo principal para o Bot, aonde faço as configurações principais do `Client` e inicio ele.

`eventFunctions.js`: Arquivo onde deixo as funções que são chamadas dependendo do evento que o `Client` recebe.

`registerCommands.js`: Arquivo onde fica a configuração do cadastro dos `Slash Commands` para esse Bot.

`/slash_commands`: Pasta onde ficam guardados os `Slash Commands`.

`/logger`: Pasta de configuração do do logger(pino).

`.env.example`: Transforme esse arquivo em `.env` e edite as variáveis conforme seu bot e client. 
