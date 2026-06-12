import {
  ChatInputCommandInteraction,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import { QUESTS } from "../../modules/quests/questDefinitions";
import { awardQuestRewards } from "../../modules/quests/questRewards";
import { renderQuestComplete } from "../../modules/quests/questRenderer";
import { sendSharePromptDM } from "../../modules/sharing/shareDelivery";
import { CHANNELS } from "../../config/channels";

export const data = new SlashCommandBuilder()
  .setName("test-quest")
  .setDescription("Admin test: complete a quest for yourself.")
  .addStringOption((option) =>
    option
      .setName("code")
      .setDescription("Quest code to complete")
      .setRequired(true)
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used in a server.",
      ephemeral: true,
    });
    return;
  }

  const code = interaction.options.getString("code", true);
  const quest = QUESTS.find((q) => q.code === code);

  if (!quest) {
    await interaction.reply({
      content: `Quest not found: \`${code}\``,
      ephemeral: true,
    });
    return;
  }

  await awardQuestRewards(interaction.guild.id, interaction.user.id, quest);

  const embed = renderQuestComplete(interaction.user.username, quest);

  await sendSharePromptDM(
    interaction.user,
    "quest",
    embed,
    CHANNELS.progression
  );

  await interaction.reply({
    content: `✅ Quest test completed: \`${quest.name}\`. Check your DMs.`,
    ephemeral: true,
  });
}
