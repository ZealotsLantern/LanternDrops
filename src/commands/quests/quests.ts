import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js";
import { getQuestProgress } from "../../database/repositories/questRepository";
import { QUESTS } from "../../modules/quests/questDefinitions";
import { createProgressBar } from "../../modules/quests/questDisplay";

export const data = new SlashCommandBuilder()
  .setName("quests")
  .setDescription("View all active quests.");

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

  if (progressRows.length === 0) {
    await interaction.reply({
      content: "📜 You have no active quests.",
      ephemeral: true
    });

    return;
  }

  let response = "📜 **Active Quests**\n\n";

  for (const row of progressRows) {
    const quest = QUESTS.find(
      (q) => q.code === row.quest_code
    );

    if (!quest) continue;

const progressBar = createProgressBar(
  row.current_progress,
  quest.targetAmount
);

response +=
  `**${quest.name}**\n` +
  `${progressBar} ${row.current_progress}/${quest.targetAmount}\n` +
  `Reward: +${quest.rewardXP} XP, +${quest.rewardLumens} Lumens\n\n`;
  }

  await interaction.reply(response);
}
