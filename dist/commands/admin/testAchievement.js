"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const achievementService_1 = require("../../modules/achievements/achievementService");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("test-achievement")
    .setDescription("Admin test: award an achievement to yourself.")
    .addStringOption((option) => option
    .setName("code")
    .setDescription("Achievement code to test")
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
    const achievementCode = interaction.options.getString("code", true);
    const achievement = await (0, achievementService_1.awardAchievement)(interaction.guild.id, interaction.user.id, achievementCode);
    if (!achievement) {
        await interaction.reply({
            content: `No achievement awarded. It may not exist or you may already have it: \`${achievementCode}\``,
            ephemeral: true,
        });
        return;
    }
    await interaction.reply({
        content: `✅ Test achievement awarded:\n\n` +
            `🏆 **${achievement.name}**\n` +
            `${achievement.description}\n\n` +
            `+${achievement.xp_reward} XP\n` +
            `+${achievement.lumens_reward} Lumens`,
        ephemeral: true,
    });
}
