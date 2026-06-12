"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderQuestComplete = renderQuestComplete;
const discord_js_1 = require("discord.js");
function renderQuestComplete(username, quest) {
    return new discord_js_1.EmbedBuilder()
        .setTitle("📜 Quest Complete!")
        .setDescription(`**${username}** completed **${quest.name}**!\n\n` +
        `${quest.description}`)
        .addFields({
        name: "Rewards",
        value: `+${quest.rewardXP} XP\n` +
            `+${quest.rewardLumens} Lumens`,
        inline: true,
    })
        .setColor(0xf5b942);
}
