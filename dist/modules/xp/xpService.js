"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleMessageXP = handleMessageXP;
const userRepository_1 = require("../../database/repositories/userRepository");
const levelService_1 = require("../levels/levelService");
const levelRepository_1 = require("../../database/repositories/levelRepository");
const lumensService_1 = require("../economy/lumensService");
const questService_1 = require("../quests/questService");
const questRewards_1 = require("../quests/questRewards");
const achievementTracker_1 = require("../achievements/achievementTracker");
const channels_1 = require("../../config/channels");
const shareDelivery_1 = require("../sharing/shareDelivery");
const levelUpRenderer_1 = require("../profile/levelUpRenderer");
const questRenderer_1 = require("../quests/questRenderer");
const cooldowns = new Map();
const COOLDOWN_MS = 60_000;
const MIN_XP = 10;
const MAX_XP = 20;
function getRandomXP() {
    return Math.floor(Math.random() * (MAX_XP - MIN_XP + 1)) + MIN_XP;
}
function getCooldownKey(guildId, userId) {
    return `${guildId}:${userId}`;
}
async function handleMessageXP(message) {
    if (message.author.bot)
        return;
    if (!message.guild)
        return;
    const guildId = message.guild.id;
    const userId = message.author.id;
    const username = message.author.username;
    const cooldownKey = getCooldownKey(guildId, userId);
    const now = Date.now();
    const lastXP = cooldowns.get(cooldownKey) ?? 0;
    if (now - lastXP < COOLDOWN_MS) {
        return;
    }
    await (0, userRepository_1.createUser)(guildId, userId, username);
    const xpAmount = getRandomXP();
    await (0, userRepository_1.addXP)(guildId, userId, xpAmount);
    const lumensAmount = await (0, lumensService_1.awardLumensForXP)(guildId, userId, xpAmount);
    const questResults = await (0, questService_1.incrementQuestsByCategory)(guildId, userId, "COMMUNITY", 1);
    for (const questResult of questResults) {
        if (questResult.completedNow) {
            await (0, questRewards_1.awardQuestRewards)(guildId, userId, questResult.quest);
            const questEmbed = (0, questRenderer_1.renderQuestComplete)(message.author.username, questResult.quest);
            const dmSent = await (0, shareDelivery_1.sendSharePromptDM)(message.author, "quest", questEmbed, channels_1.CHANNELS.progression);
            if (!dmSent && message.channel.isSendable()) {
                await message.channel.send(`${message.author}, you completed **${questResult.quest.name}**! ` +
                    `I could not DM you a share prompt.`);
            }
        }
    }
    const newLevel = await (0, levelService_1.checkLevelUp)(guildId, userId);
    if (newLevel) {
        const title = await (0, levelRepository_1.getTitleForLevel)(guildId, newLevel);
        await (0, achievementTracker_1.checkLevelMilestones)(guildId, userId, newLevel);
        const levelUpEmbed = (0, levelUpRenderer_1.renderLevelUp)(message.author.username, newLevel, title?.title ?? "Wanderer");
        const dmSent = await (0, shareDelivery_1.sendSharePromptDM)(message.author, "level", levelUpEmbed, channels_1.CHANNELS.progression);
        if (!dmSent && message.channel.isSendable()) {
            await message.channel.send(`${message.author}, you leveled up to **Level ${newLevel}**! ` +
                `I could not DM you a share prompt.`);
        }
    }
    cooldowns.set(cooldownKey, now);
    console.log(`Awarded ${xpAmount} XP and ${lumensAmount} Lumens to ${username} in ${message.guild.name}`);
}
