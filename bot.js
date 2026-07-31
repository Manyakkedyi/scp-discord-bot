const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.on('ready', () => {
  console.log(`Bot başarıyla giriş yaptı: ${client.user.tag}`);
});

// Yeni üye katıldığında ID ile rolü verme
client.on('guildMemberAdd', async (member) => {
  try {
    const roleId = "BURAYA_ROL_IDNIZI_YAZIN"; // Tırnak içine kopyaladığın ID'yi yapıştır
    const role = member.guild.roles.cache.get(roleId);

    if (!role) {
      console.log(`⚠️ Hata: Belirtilen ID'ye sahip rol bulunamadı!`);
      return;
    }

    await member.roles.add(role);
    console.log(`✅ ${member.user.tag} sunucuya katıldı ve ${role.name} rolü verildi.`);
  } catch (error) {
    console.error("Rol verme sırasında bir hata oluştu:", error);
  }
});

// Bonus komutumuz
client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith('!levelver')) {
    if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
      return message.reply("⚠️ Bu komutu kullanmak için Yönetici yetkisine sahip olmalısın.");
    }

    const args = message.content.trim().split(/\s+/);
    const targetName = args[1];
    const level = args[2];

    if (!targetName || !level) {
      return message.reply("Kullanım: `!levelver KullaniciAdi Level-3`");
    }

    message.reply(`${level} başarıyla **${targetName}** e entegre edildi`);
  }
});

client.login(process.env.TOKEN);