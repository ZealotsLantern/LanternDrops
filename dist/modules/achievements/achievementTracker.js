"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkFirstMessage = checkFirstMessage;
exports.checkVoiceInitiate = checkVoiceInitiate;
exports.checkFirstQuest = checkFirstQuest;
exports.checkQuestMilestones = checkQuestMilestones;
exports.checkLevelMilestones = checkLevelMilestones;
exports.checkMessageMilestones = checkMessageMilestones;
exports.checkVoiceHourMilestones = checkVoiceHourMilestones;
const achievementService_1 = require("./achievementService");
const achievementProgress_1 = require("./achievementProgress");
async function checkFirstMessage(guildId, discordId) {
    return await (0, achievementService_1.awardAchievement)(guildId, discordId, "FIRST_MESSAGE");
}
async function checkVoiceInitiate(guildId, discordId) {
    return await (0, achievementService_1.awardAchievement)(guildId, discordId, "VOICE_INITIATE");
}
async function checkFirstQuest(guildId, discordId) {
    return await (0, achievementService_1.awardAchievement)(guildId, discordId, "FIRST_QUEST");
}
async function checkQuestMilestones(guildId, discordId, completedQuestCount) {
    if (completedQuestCount >= 10) {
        await (0, achievementService_1.awardAchievement)(guildId, discordId, "QUEST_10");
    }
    if (completedQuestCount >= 50) {
        await (0, achievementService_1.awardAchievement)(guildId, discordId, "QUEST_50");
    }
    if (completedQuestCount >= 100) {
        await (0, achievementService_1.awardAchievement)(guildId, discordId, "QUEST_100");
    }
}
async function checkLevelMilestones(guildId, discordId, level) {
    if (level >= 10) {
        await (0, achievementService_1.awardAchievement)(guildId, discordId, "LEVEL_10");
    }
    if (level >= 25) {
        await (0, achievementService_1.awardAchievement)(guildId, discordId, "LEVEL_25");
    }
}
async function checkMessageMilestones(guildId, discordId) {
    const message100 = await (0, achievementProgress_1.incrementAchievementProgress)(guildId, discordId, "MESSAGE_100", 1, 100);
    const message1000 = await (0, achievementProgress_1.incrementAchievementProgress)(guildId, discordId, "MESSAGE_1000", 1, 1000);
    return message100 ?? message1000;
}
async function checkVoiceHourMilestones(guildId, discordId, eligibleMinutes) {
    return await (0, achievementProgress_1.incrementAchievementProgress)(guildId, discordId, "VOICE_10_HOURS", eligibleMinutes, 600);
}
