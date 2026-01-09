const { EmbedBuilder, SlashCommandBuilder } = require('discord.js');

module.exports = {
    dataMyUser: new SlashCommandBuilder()
    .setName('myuser')
    .setDescription('Retorna informações sobre o usuário que chamou este comando'),

    async MyUser(params) {
        const member = params.interaction.member;
        const joinDate = Date.now() - member.joinedTimestamp; // Obtém os dias desde a entrada do membro no servidor em timestamp
        const nickname = member.nickname;
        const id = member.id;
        const tag = member.user.tag;
        const color = member.roles.highest.hexColor || '#7289da';
        
        // Arruma o cálculo de quantos dias desde a entrada do membro no servidor
        const daysInServer =  Math.floor(joinDate / (1000 * 60 * 60 * 24));

        let arrFields = [
            { name: 'ID', value: id+"", inline: true },
            { name: 'Tag', value: tag+"", inline: true },
            { name: 'Dias no servidor', value: (daysInServer == 0 ? '0 (menos de 24h)' : daysInServer)+"", inline: true }
        ]

        if(nickname) {
            arrFields.push({ name: 'Nick', value: nickname+"", inline: true });
        }
    
        const embeds = new EmbedBuilder()
            .setColor(color)
            .setAuthor({ name: member.user.username, iconURL: member.user.avatarURL(), url: 'https://discordapp.com/users/'+member.user.id })
            .addFields(arrFields)
            .setImage(member.user.avatarURL())
            .setTimestamp()
            .setFooter({ text: member.user.username, iconURL: member.guild.iconURL() });
    
        await params.interaction.reply({ embeds: [embeds]})
    }
}


