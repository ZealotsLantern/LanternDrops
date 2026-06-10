"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkVoiceAchievements = checkVoiceAchievements;
const achievementRepository_1 = require("../../database/repositories/achievementRepository");
const VOICE_ACHIEVEMENTS = [
    { code: "VOICE_INITIATE", minutes: 1 },
    { code: "SOCIABLE", minutes: 60 },
    { code: "VOICE_VETERAN", minutes: 600 },
    { code: "CAMPFIRE_KEEPER", minutes: 6000 },
    { code: "ELDER_FLAME", minutes: 30000 },
];
async function checkVoiceAchievements(guildId, userId, totalVoiceMinutes) {
    for (const achievement of VOICE_ACHIEVEMENTS) {
        if (totalVoiceMinutes >= achievement.minutes) {
            const alreadyEarned = await (0, achievementRepository_1.hasAchievement)(guildId, userId, achievement.code);
            if (!alreadyEarned) {
                await (0, achievementRepository_1.awardAchievement)(guildId, userId, achievement.code);
                console.log(`ACHIEVEMENT UNLOCKED: ${achievement.code} for ${userId}`);
            }
        }
    }
}
