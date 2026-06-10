"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const dotenv_1 = __importDefault(require("dotenv"));
const xpService_1 = require("./modules/xp/xpService");
// LEGACY ----- import { checkFirstSteps } from "./modules/achievements/achievementService";
const voiceService_1 = require("./modules/voice/voiceService");
const achievementNotifier_1 = require("./modules/achievements/achievementNotifier");
const discord_js_2 = require("discord.js");
const achievementTracker_1 = require("./modules/achievements/achievementTracker");
const interactionHandler_1 = require("./handlers/interactionHandler");
dotenv_1.default.config();
const token = process.env.DISCORD_TOKEN;
if (!token) {
    throw new Error("Missing DISCORD_TOKEN in .env");
}
const client = new discord_js_1.Client({
    intents: [
        discord_js_1.GatewayIntentBits.Guilds,
        discord_js_1.GatewayIntentBits.GuildMessages,
        discord_js_1.GatewayIntentBits.MessageContent,
        discord_js_1.GatewayIntentBits.GuildMembers,
        discord_js_1.GatewayIntentBits.GuildVoiceStates
    ]
});
client.once("clientReady", () => {
    console.log(`Lantern Bot online as ${client.user?.tag}`);
});
client.on("messageCreate", async (message) => {
    if (message.author.bot)
        return;
    if (!message.guild)
        return;
    try {
        await (0, xpService_1.handleMessageXP)(message);
        const achievement = await (0, achievementTracker_1.checkFirstMessage)(message.guild.id, message.author.id);
        if (achievement && message.channel instanceof discord_js_2.TextChannel) {
            await (0, achievementNotifier_1.notifyAchievement)(message.channel, achievement);
        }
        const messageMilestone = await (0, achievementTracker_1.checkMessageMilestones)(message.guild.id, message.author.id);
        if (messageMilestone && message.channel instanceof discord_js_2.TextChannel) {
            await (0, achievementNotifier_1.notifyAchievement)(message.channel, messageMilestone);
        }
    }
    catch (error) {
        console.error("Message handler failed:", error);
    }
    console.log(`[${message.guild.name}] ${message.author.tag}: ${message.content}`);
});
client.on("voiceStateUpdate", async (oldState, newState) => {
    console.log(`VOICE EVENT: ${oldState.channelId} -> ${newState.channelId}`);
    try {
        await (0, voiceService_1.handleVoiceStateUpdate)(oldState, newState);
    }
    catch (error) {
        console.error("Voice handler failed:", error);
    }
});
client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand())
        return;
    try {
        await (0, interactionHandler_1.handleInteraction)(interaction);
    }
    catch (error) {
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
