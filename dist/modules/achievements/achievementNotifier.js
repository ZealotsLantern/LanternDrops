"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifyAchievement = notifyAchievement;
const channels_1 = require("../../config/channels");
const shareDelivery_1 = require("../sharing/shareDelivery");
const achievementRenderer_1 = require("./achievementRenderer");
async function notifyAchievement(channel, achievement, user) {
    if (user) {
        const embed = (0, achievementRenderer_1.renderAchievementUnlock)(user.username, achievement);
        const dmSent = await (0, shareDelivery_1.sendSharePromptDM)(user, "achievement", embed, channels_1.CHANNELS.progression);
        if (!dmSent) {
            await channel.send(`${user}, you unlocked **${achievement.name}**! I could not DM you a share prompt.`);
        }
        return;
    }
    await channel.send(`🏆 **Achievement Unlocked!**\n\n` +
        `**${achievement.name}**\n` +
        `${achievement.description}\n\n` +
        `+${achievement.xp_reward} XP\n` +
        `+${achievement.lumens_reward} Lumens`);
}
