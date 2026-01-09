const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    dataPing: new SlashCommandBuilder()
    .setName('ping') // Em caixa baixa
    .setDescription('Responde com o ping'),
    
    async Ping(params) {
        const sent = await params.interaction.reply({
            content: '🏓 Calculando ping...',
            fetchReply: true
        });

        const latency = sent.createdTimestamp - params.interaction.createdTimestamp;
        const gatewayPing = params.interaction.client.ws.ping;

        await params.interaction.editReply(
            `📡 Latência: **${latency}ms**\n` +
            `🌐 Gateway: **${gatewayPing}ms**`
        );
    }
}