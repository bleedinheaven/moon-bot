const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`${client.user.tag} 已上線！`);
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;
  console.log(message.content);
});

client.login(process.env.TOKEN);
const http = require("http");

http.createServer((req, res) => {
  res.write("Bot is alive");
  res.end();
}).listen(process.env.PORT || 3000);
