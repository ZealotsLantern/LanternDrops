import { REST, Routes } from "discord.js";
import dotenv from "dotenv";
import { commandData } from "./commands/commandRegistry";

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

const rest = new REST({ version: "10" }).setToken(token);

async function deployCommands() {
  try {
    console.log("Deploying slash commands...");

    await rest.put(
      Routes.applicationGuildCommands(clientId as string, guildId),
      { body: commandData }
    );

    console.log("Slash commands deployed.");
  } catch (error) {
    console.error(error);
  }
}

deployCommands();
