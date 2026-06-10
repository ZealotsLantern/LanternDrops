import { REST, Routes } from "discord.js";
import dotenv from "dotenv";
import { data as balanceCommand } from "./commands/economy/balance";
import { data as profileCommand } from "./commands/economy/profile";
import { data as shopCommand } from "./commands/economy/shop";
import { data as redeemCommand } from "./commands/economy/redeem";
import { data as inventoryCommand } from "./commands/economy/inventory";
import * as questCommand from "./commands/quests/quest";
import * as questsCommand from "./commands/quests/quests";
import * as testAchievementCommand from "./commands/admin/testAchievement";

dotenv.config();

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = "1513249593557778522";

if (!token) {
  throw new Error("Missing DISCORD_TOKEN in .env");
}

if (!clientId) {
  throw new Error("Missing CLIENT_ID in .env");
}

const commands = [
  balanceCommand.toJSON(),
  profileCommand.toJSON(),
  shopCommand.toJSON(),
  redeemCommand.toJSON(),
  inventoryCommand.toJSON(),
  questCommand.data.toJSON(),
  questsCommand.data.toJSON(),
  testAchievementCommand.data.toJSON(),
];

const rest = new REST({ version: "10" }).setToken(token);

async function deployCommands() {
  try {
    console.log("Deploying slash commands...");

    await rest.put(
      Routes.applicationGuildCommands(clientId as string, guildId),
      { body: commands }
    );

    console.log("Slash commands deployed.");
  } catch (error) {
    console.error(error);
  }
}

deployCommands();
