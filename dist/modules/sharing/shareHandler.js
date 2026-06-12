"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleShareButton = handleShareButton;
const discord_js_1 = require("discord.js");
const sharePrompt_1 = require("./sharePrompt");
async function handleShareButton(interaction) {
    const [action, contentType, ownerId, targetChannelId] = interaction.customId.split(":");
    if (!action.startsWith("share")) {
        return false;
    }
    if (!ownerId || interaction.user.id !== ownerId) {
        await interaction.reply({
            content: "This share prompt does not belong to you.",
            flags: discord_js_1.MessageFlags.Ephemeral,
        });
        return true;
    }
    if (action === "share_cancel") {
        await interaction.update({
            content: "Kept private.",
            components: (0, sharePrompt_1.createDisabledShareComponents)(),
        });
        return true;
    }
    if (action === "share_public") {
        const embed = interaction.message.embeds[0];
        if (!embed) {
            await interaction.update({
                content: "Unable to share. No preview was found.",
                components: (0, sharePrompt_1.createDisabledShareComponents)(),
            });
            return true;
        }
        let channel = interaction.channel;
        if (targetChannelId) {
            const targetChannel = await interaction.client.channels.fetch(targetChannelId);
            if (targetChannel && targetChannel.isSendable()) {
                channel = targetChannel;
            }
        }
        if (!channel || !channel.isSendable()) {
            await interaction.update({
                content: "Unable to share in this channel.",
                components: (0, sharePrompt_1.createDisabledShareComponents)(),
            });
            return true;
        }
        await channel.send({
            content: `${interaction.user} shared their ${contentType}.`,
            embeds: [embed],
        });
        await interaction.update({
            content: "Shared publicly.",
            components: (0, sharePrompt_1.createDisabledShareComponents)(),
        });
        return true;
    }
    return false;
}
