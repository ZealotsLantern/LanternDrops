"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const rewardRepository_1 = require("../../database/repositories/rewardRepository");
const userRepository_1 = require("../../database/repositories/userRepository");
const redemptionRepository_1 = require("../../database/repositories/redemptionRepository");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("redeem")
    .setDescription("Redeem a reward.")
    .addStringOption(option => option
    .setName("code")
    .setDescription("Reward code")
    .setRequired(true));
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply({
            content: "This command can only be used in a server.",
            ephemeral: true
        });
        return;
    }
    const rewardCode = interaction.options
        .getString("code", true)
        .toUpperCase();
    const reward = await (0, rewardRepository_1.getRewardByCode)(interaction.guild.id, rewardCode);
    if (!reward) {
        await interaction.reply({
            content: "Reward not found.",
            ephemeral: true
        });
        return;
    }
    const currentLumens = await (0, userRepository_1.getUserLumens)(interaction.guild.id, interaction.user.id);
    if (currentLumens < reward.cost_lumens) {
        await interaction.reply({
            content: `You need ${reward.cost_lumens} Lumens to redeem ` +
                `${reward.name}.`,
            ephemeral: true
        });
        return;
    }
    await (0, userRepository_1.removeLumens)(interaction.guild.id, interaction.user.id, reward.cost_lumens);
    await (0, redemptionRepository_1.createRedemption)(interaction.guild.id, interaction.user.id, reward.code, reward.cost_lumens);
    await interaction.reply({
        content: `🎉 Redemption Successful!\n\n` +
            `Reward: **${reward.name}**\n` +
            `Cost: **${reward.cost_lumens} Lumens**\n` +
            `Status: **Pending**`,
        ephemeral: true
    });
}
