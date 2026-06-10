"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const questRepository_1 = require("../../database/repositories/questRepository");
const questDefinitions_1 = require("../../modules/quests/questDefinitions");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("quest")
    .setDescription("View your active quest.");
async function execute(interaction) {
    if (!interaction.guild) {
        return;
    }
    const progressRows = await (0, questRepository_1.getQuestProgress)(interaction.guild.id, interaction.user.id);
    const row = progressRows[0];
    if (!row) {
        await interaction.reply({
            content: "📜 You have no active quests yet.",
            ephemeral: true
        });
        return;
    }
    const quest = questDefinitions_1.QUESTS.find((q) => q.code === row.quest_code);
    if (!quest) {
        await interaction.reply({
            content: "Quest definition not found.",
            ephemeral: true
        });
        return;
    }
    await interaction.reply(`📜 **${quest.name}**\n\n` +
        `${quest.description}\n\n` +
        `Progress: ${row.current_progress}/${quest.targetAmount}\n\n` +
        `Reward:\n` +
        `+${quest.rewardXP} XP\n` +
        `+${quest.rewardLumens} Lumens`);
}
