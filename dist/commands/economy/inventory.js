"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const redemptionRepository_1 = require("../../database/repositories/redemptionRepository");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("inventory")
    .setDescription("View your redeemed rewards.");
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply("This command can only be used in a server.");
        return;
    }
    const redemptions = await (0, redemptionRepository_1.getUserRedemptions)(interaction.guild.id, interaction.user.id);
    if (redemptions.length === 0) {
        await interaction.reply({
            content: "Your inventory is empty.",
            ephemeral: true
        });
        return;
    }
    const list = redemptions
        .map((item) => `🎁 **${item.reward_code}**\n` +
        `Status: **${item.status}**\n` +
        `Cost: ${item.cost_lumens} Lumens`)
        .join("\n\n");
    await interaction.reply({
        content: `🏮 **${interaction.user.username}'s Inventory**\n\n${list}`,
        ephemeral: true
    });
}
