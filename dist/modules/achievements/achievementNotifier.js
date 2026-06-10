"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifyAchievement = notifyAchievement;
async function notifyAchievement(channel, achievement) {
    await channel.send(`🏆 **Achievement Unlocked!**\n\n` +
        `**${achievement.name}**\n` +
        `${achievement.description}\n\n` +
        `+${achievement.xp_reward} XP\n` +
        `+${achievement.lumen_reward} Lumens`);
}
