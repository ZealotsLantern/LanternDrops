"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const questRepository_1 = require("../../database/repositories/questRepository");
const questDefinitions_1 = require("../../modules/quests/questDefinitions");
const questDisplay_1 = require("../../modules/quests/questDisplay");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("quests")
    .setDescription("View all active quests.");
async function execute(interaction) {
    if (!interaction.guild) {
        return;
    }
    const progressRows = await (0, questRepository_1.getQuestProgress)(interaction.guild.id, interaction.user.id);
    if (progressRows.length === 0) {
        await interaction.reply({
            content: "📜 You have no active quests.",
            ephemeral: true
        });
        return;
    }
    let response = "📜 **Active Quests**\n\n";
    for (const row of progressRows) {
        const quest = questDefinitions_1.QUESTS.find((q) => q.code === row.quest_code);
        if (!quest)
            continue;
        const progressBar = (0, questDisplay_1.createProgressBar)(row.current_progress, quest.targetAmount);
        response +=
            `**${quest.name}**\n` +
                `${progressBar} ${row.current_progress}/${quest.targetAmount}\n` +
                `Reward: +${quest.rewardXP} XP, +${quest.rewardLumens} Lumens\n\n`;
    }
    await interaction.reply(response);
}
