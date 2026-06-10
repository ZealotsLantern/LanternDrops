import { Client, GatewayIntentBits } from "discord.js";
import dotenv from "dotenv";

import { handleMessageXP } from "./modules/xp/xpService";
// LEGACY ----- import { checkFirstSteps } from "./modules/achievements/achievementService";
import { handleVoiceStateUpdate } from "./modules/voice/voiceService";

import * as balanceCommand from "./commands/economy/balance";
import * as profileCommand from "./commands/economy/profile";
import * as shopCommand from "./commands/economy/shop";
import * as redeemCommand from "./commands/economy/redeem";
import * as inventoryCommand from "./commands/economy/inventory";
import * as questCommand from "./commands/quests/quest";
import * as questsCommand from "./commands/quests/quests";
import { awardAchievement } from "./modules/achievements/achievementService";
import { notifyAchievement } from "./modules/achievements/achievementNotifier";
import { TextChannel } from "discord.js";
import { checkFirstMessage,checkMessageMilestones, } from "./modules/achievements/achievementTracker";

dotenv.config();

const token = process.env.DISCORD_TOKEN;

if (!token) {
  throw new Error("Missing DISCORD_TOKEN in .env");
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once("clientReady", () => {
  console.log(`Lantern Bot online as ${client.user?.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;

  try {
    await handleMessageXP(message);

const achievement = await checkFirstMessage(
  message.guild.id,
  message.author.id
);

    if (achievement && message.channel instanceof TextChannel) {
      await notifyAchievement(message.channel, achievement);
    }

const messageMilestone = await checkMessageMilestones(
  message.guild.id,
  message.author.id
);

if (messageMilestone && message.channel instanceof TextChannel) {
  await notifyAchievement(message.channel, messageMilestone);
}

  } catch (error) {
    console.error("Message handler failed:", error);
  }

  console.log(
    `[${message.guild.name}] ${message.author.tag}: ${message.content}`
  );
});

client.on("voiceStateUpdate", async (oldState, newState) => {
  console.log(
    `VOICE EVENT: ${oldState.channelId} -> ${newState.channelId}`
  );

  try {
    await handleVoiceStateUpdate(oldState, newState);
  } catch (error) {
    console.error("Voice handler failed:", error);
  }
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  try {
    switch (interaction.commandName) {
      case "balance":
        await balanceCommand.execute(interaction);
        break;

      case "profile":
        await profileCommand.execute(interaction);
        break;

      case "shop":
        await shopCommand.execute(interaction);
        break;

      case "redeem":
        await redeemCommand.execute(interaction);
        break;

      case "inventory":
        await inventoryCommand.execute(interaction);
        break;
      
      case "quest":
        await questCommand.execute(interaction);
        break;

      case "quests":
        await questsCommand.execute(interaction);
        break;
    }

  } catch (error) {
    console.error("Interaction failed:", error);

    if (interaction.isRepliable()) {
      await interaction.reply({
        content: "An error occurred while processing the command.",
        ephemeral: true
      });
    }
  }
});

client.login(token);
