"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderLevelUp = renderLevelUp;
const discord_js_1 = require("discord.js");
function renderLevelUp(username, level, title) {
    return new discord_js_1.EmbedBuilder()
        .setTitle("🌟 Level Up!")
        .setDescription(`**${username}** has reached **Level ${level}**!\n\n` +
        `🏮 New Title: **${title}**`)
        .setColor(0xf5b942);
}
