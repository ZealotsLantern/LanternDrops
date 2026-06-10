"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const userRepository_1 = require("../../database/repositories/userRepository");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("balance")
    .setDescription("Check your Lumen balance.");
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply("This command can only be used in a server.");
        return;
    }
    const lumens = await (0, userRepository_1.getUserLumens)(interaction.guild.id, interaction.user.id);
    await interaction.reply({
        content: `🏮 ${interaction.user.username}, you have **${lumens} Lumens**.`,
        ephemeral: true
    });
}
