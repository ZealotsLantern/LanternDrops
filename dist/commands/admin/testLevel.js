"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const achievementTracker_1 = require("../../modules/achievements/achievementTracker");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("test-level")
    .setDescription("Admin test: check level milestone achievements for yourself.")
    .addIntegerOption((option) => option
    .setName("level")
    .setDescription("Level to test")
    .setRequired(true))
    .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.Administrator);
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply({
            content: "This command can only be used in a server.",
            ephemeral: true,
        });
        return;
    }
    const level = interaction.options.getInteger("level", true);
    await (0, achievementTracker_1.checkLevelMilestones)(interaction.guild.id, interaction.user.id, level);
    await interaction.reply({
        content: `✅ Level milestone test ran for level ${level}.`,
        ephemeral: true,
    });
}
