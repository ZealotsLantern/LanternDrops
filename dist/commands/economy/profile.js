"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const userRepository_1 = require("../../database/repositories/userRepository");
const levelRepository_1 = require("../../database/repositories/levelRepository");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("profile")
    .setDescription("View your community profile.");
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply("This command can only be used in a server.");
        return;
    }
    const user = await (0, userRepository_1.getUser)(interaction.guild.id, interaction.user.id);
    if (!user) {
        await interaction.reply({
            content: "You do not have a profile yet. Send a message first to begin earning XP.",
            ephemeral: true
        });
        return;
    }
    const title = await (0, levelRepository_1.getTitleForLevel)(interaction.guild.id, user.level);
    await interaction.reply({
        content: `🏮 **${interaction.user.username}'s Profile**\n\n` +
            `**Title:** ${title?.title ?? "Wanderer"}\n` +
            `**Level:** ${user.level}\n` +
            `**XP:** ${user.xp}\n` +
            `**Lumens:** ${user.lumens}\n` +
            `**Reputation:** ${user.reputation}`,
        ephemeral: true
    });
}
