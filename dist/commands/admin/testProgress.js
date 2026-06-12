"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const achievementProgress_1 = require("../../modules/achievements/achievementProgress");
const achievementNotifier_1 = require("../../modules/achievements/achievementNotifier");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("test-progress")
    .setDescription("Admin test: increment achievement progress for yourself.")
    .addStringOption((option) => option
    .setName("code")
    .setDescription("Achievement code to progress")
    .setRequired(true))
    .addIntegerOption((option) => option
    .setName("amount")
    .setDescription("Progress amount to add")
    .setRequired(true))
    .addIntegerOption((option) => option
    .setName("target")
    .setDescription("Target amount required to unlock")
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
    const code = interaction.options.getString("code", true);
    const amount = interaction.options.getInteger("amount", true);
    const target = interaction.options.getInteger("target", true);
    const achievement = await (0, achievementProgress_1.incrementAchievementProgress)(interaction.guild.id, interaction.user.id, code, amount, target);
    if (achievement) {
        if (interaction.channel instanceof discord_js_1.TextChannel) {
            await (0, achievementNotifier_1.notifyAchievement)(interaction.channel, achievement, interaction.user);
        }
        await interaction.reply({
            content: `✅ Progress test completed and achievement unlocked:\n\n` +
                `🏆 **${achievement.name}**\n` +
                `${achievement.description}\n\n` +
                `+${achievement.xp_reward} XP\n` +
                `+${achievement.lumens_reward} Lumens`,
            ephemeral: true,
        });
        return;
    }
    await interaction.reply({
        content: `✅ Progress added: \`${amount}\` toward \`${code}\`. No unlock yet.`,
        ephemeral: true,
    });
}
