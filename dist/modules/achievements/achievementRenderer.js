"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderAchievementUnlock = renderAchievementUnlock;
const discord_js_1 = require("discord.js");
function renderAchievementUnlock(username, achievement) {
    return new discord_js_1.EmbedBuilder()
        .setTitle("🏆 Achievement Unlocked!")
        .setDescription(`**${username}** unlocked **${achievement.name}**!\n\n` +
        `${achievement.description}`)
        .addFields({
        name: "Category",
        value: achievement.category ?? "General",
        inline: true,
    }, {
        name: "Rarity",
        value: achievement.rarity ?? "Common",
        inline: true,
    }, {
        name: "Rewards",
        value: `+${achievement.xp_reward ?? 0} XP\n` +
            `+${achievement.lumens_reward ?? 0} Lumens`,
        inline: true,
    })
        .setColor(0xf5b942);
}
