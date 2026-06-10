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
const balance_1 = require("./commands/economy/balance");
const profile_1 = require("./commands/economy/profile");
const shop_1 = require("./commands/economy/shop");
const redeem_1 = require("./commands/economy/redeem");
const inventory_1 = require("./commands/economy/inventory");
const questCommand = __importStar(require("./commands/quests/quest"));
const questsCommand = __importStar(require("./commands/quests/quests"));
const testAchievementCommand = __importStar(require("./commands/admin/testAchievement"));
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
const commands = [
    balance_1.data.toJSON(),
    profile_1.data.toJSON(),
    shop_1.data.toJSON(),
    redeem_1.data.toJSON(),
    inventory_1.data.toJSON(),
    questCommand.data.toJSON(),
    questsCommand.data.toJSON(),
    testAchievementCommand.data.toJSON(),
];
const rest = new discord_js_1.REST({ version: "10" }).setToken(token);
async function deployCommands() {
    try {
        console.log("Deploying slash commands...");
        await rest.put(discord_js_1.Routes.applicationGuildCommands(clientId, guildId), { body: commands });
        console.log("Slash commands deployed.");
    }
    catch (error) {
        console.error(error);
    }
}
deployCommands();
