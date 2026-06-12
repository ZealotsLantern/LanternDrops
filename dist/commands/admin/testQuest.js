"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const questDefinitions_1 = require("../../modules/quests/questDefinitions");
const questRewards_1 = require("../../modules/quests/questRewards");
const questRenderer_1 = require("../../modules/quests/questRenderer");
const shareDelivery_1 = require("../../modules/sharing/shareDelivery");
const channels_1 = require("../../config/channels");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("test-quest")
    .setDescription("Admin test: complete a quest for yourself.")
    .addStringOption((option) => option
    .setName("code")
    .setDescription("Quest code to complete")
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
    const quest = questDefinitions_1.QUESTS.find((q) => q.code === code);
    if (!quest) {
        await interaction.reply({
            content: `Quest not found: \`${code}\``,
            ephemeral: true,
        });
        return;
    }
    await (0, questRewards_1.awardQuestRewards)(interaction.guild.id, interaction.user.id, quest);
    const embed = (0, questRenderer_1.renderQuestComplete)(interaction.user.username, quest);
    await (0, shareDelivery_1.sendSharePromptDM)(interaction.user, "quest", embed, channels_1.CHANNELS.progression);
    await interaction.reply({
        content: `✅ Quest test completed: \`${quest.name}\`. Check your DMs.`,
        ephemeral: true,
    });
}
