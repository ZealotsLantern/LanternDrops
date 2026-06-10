import {
  ChatInputCommandInteraction,
  SlashCommandBuilder
} from "discord.js";

import { getQuestProgress } from "../../database/repositories/questRepository";
import { QUESTS } from "../../modules/quests/questDefinitions";

export const data = new SlashCommandBuilder()
  .setName("quest")
  .setDescription("View your active quest.");

export async function execute(
  interaction: ChatInputCommandInteraction
) {
  if (!interaction.guild) {
    return;
  }

  const progressRows = await getQuestProgress(
    interaction.guild.id,
    interaction.user.id
  );

  const row = progressRows[0];

  if (!row) {
    await interaction.reply({
      content: "📜 You have no active quests yet.",
      ephemeral: true
    });

    return;
  }

  const quest = QUESTS.find(
    (q) => q.code === row.quest_code
  );

  if (!quest) {
    await interaction.reply({
      content: "Quest definition not found.",
      ephemeral: true
    });

    return;
  }

  await interaction.reply(
    `📜 **${quest.name}**\n\n` +
    `${quest.description}\n\n` +
    `Progress: ${row.current_progress}/${quest.targetAmount}\n\n` +
    `Reward:\n` +
    `+${quest.rewardXP} XP\n` +
    `+${quest.rewardLumens} Lumens`
  );
}
