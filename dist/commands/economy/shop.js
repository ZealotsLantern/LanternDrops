"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const rewardRepository_1 = require("../../database/repositories/rewardRepository");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("shop")
    .setDescription("View available Lumen rewards.");
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply("This command can only be used in a server.");
        return;
    }
    const rewards = await (0, rewardRepository_1.getActiveRewards)(interaction.guild.id);
    if (rewards.length === 0) {
        await interaction.reply({
            content: "The reward shop is currently empty.",
            ephemeral: true
        });
        return;
    }
    const rewardList = rewards
        .map((reward) => {
        const cooldown = reward.cooldown_days
            ? `\nCooldown: ${reward.cooldown_days} days`
            : "";
        return (`🎁 **${reward.name}**\n` +
            `Code: \`${reward.code}\`\n` +
            `Cost: **${reward.cost_lumens} Lumens**\n` +
            `${reward.description ?? "No description."}` +
            cooldown);
    })
        .join("\n\n");
    await interaction.reply({
        content: `🏮 **Lumen Reward Shop**\n\n${rewardList}`,
        ephemeral: true
    });
}
