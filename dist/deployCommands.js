"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const dotenv_1 = __importDefault(require("dotenv"));
const commandRegistry_1 = require("./commands/commandRegistry");
dotenv_1.default.config();
const token = process.env.DISCORD_TOKEN;
const clientId = process.env.CLIENT_ID;
const guildId = "1513249593557778522";
if (!token) {
    throw new Error("Missing DISCORD_TOKEN in .env");
}
if (!clientId) {
    throw new Error("Missing CLIENT_ID in .env");
}
const rest = new discord_js_1.REST({ version: "10" }).setToken(token);
async function deployCommands() {
    try {
        console.log("Deploying slash commands...");
        await rest.put(discord_js_1.Routes.applicationGuildCommands(clientId, guildId), { body: commandRegistry_1.commandData });
        console.log("Slash commands deployed.");
    }
    catch (error) {
        console.error(error);
    }
}
deployCommands();
