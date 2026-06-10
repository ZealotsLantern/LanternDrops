"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const discord_js_1 = require("discord.js");
const dotenv_1 = __importDefault(require("dotenv"));
const xpService_1 = require("./modules/xp/xpService");
// LEGACY ----- import { checkFirstSteps } from "./modules/achievements/achievementService";
const voiceService_1 = require("./modules/voice/voiceService");
const balanceCommand = __importStar(require("./commands/economy/balance"));
const profileCommand = __importStar(require("./commands/economy/profile"));
const shopCommand = __importStar(require("./commands/economy/shop"));
const redeemCommand = __importStar(require("./commands/economy/redeem"));
const inventoryCommand = __importStar(require("./commands/economy/inventory"));
const questCommand = __importStar(require("./commands/quests/quest"));
const questsCommand = __importStar(require("./commands/quests/quests"));
const achievementNotifier_1 = require("./modules/achievements/achievementNotifier");
const discord_js_2 = require("discord.js");
const achievementTracker_1 = require("./modules/achievements/achievementTracker");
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
