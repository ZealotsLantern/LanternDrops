"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderProfile = renderProfile;
const discord_js_1 = require("discord.js");
function renderProfile(profile) {
    const recentAchievements = profile.recentAchievements.length > 0
        ? profile.recentAchievements
            .map((achievement) => `${achievement.icon} ${achievement.name}`)
            .join("\n")
        : "None yet";
    return new discord_js_1.EmbedBuilder()
        .setTitle(`🏮 ${profile.username}`)
        .setDescription(`**${profile.title}**`)
        .addFields({
        name: "📈 Progress",
        value: `Level: **${profile.level}**\n` +
            `XP: **${profile.xp}**\n` +
            `Lumens: **${profile.lumens}**`,
        inline: true,
    }, {
        name: "🤝 Reputation",
        value: `${profile.reputation}`,
        inline: true,
    }, {
        name: "🏆 Achievements",
        value: `${profile.achievementCount}`,
        inline: true,
    }, {
        name: "Recent Achievements",
        value: recentAchievements,
    })
        .setColor(0xf5b942);
}
