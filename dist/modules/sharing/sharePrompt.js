"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSharePrompt = createSharePrompt;
exports.createDisabledShareComponents = createDisabledShareComponents;
const discord_js_1 = require("discord.js");
function createSharePrompt(contentType, ownerId, embed, targetChannelId) {
    const targetSuffix = targetChannelId ? `:${targetChannelId}` : "";
    const row = new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.ButtonBuilder()
        .setCustomId(`share_cancel:${contentType}:${ownerId}${targetSuffix}`)
        .setLabel("Keep Private")
        .setStyle(discord_js_1.ButtonStyle.Secondary), new discord_js_1.ButtonBuilder()
        .setCustomId(`share_public:${contentType}:${ownerId}${targetSuffix}`)
        .setLabel("Share Publicly")
        .setStyle(discord_js_1.ButtonStyle.Primary));
    return {
        content: "Preview ready. Would you like to share this publicly?\n" +
            "This prompt is only usable by you.",
        embeds: [embed],
        components: [row],
        ephemeral: true,
    };
}
function createDisabledShareComponents() {
    const row = new discord_js_1.ActionRowBuilder().addComponents(new discord_js_1.ButtonBuilder()
        .setCustomId("share_cancel_disabled")
        .setLabel("Keep Private")
        .setStyle(discord_js_1.ButtonStyle.Secondary)
        .setDisabled(true), new discord_js_1.ButtonBuilder()
        .setCustomId("share_public_disabled")
        .setLabel("Share Publicly")
        .setStyle(discord_js_1.ButtonStyle.Primary)
        .setDisabled(true));
    return [row];
}
