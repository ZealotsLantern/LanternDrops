import { Interaction } from "discord.js";
import { commands } from "../commands/commandRegistry";
import { handleShareButton } from "../modules/sharing/shareHandler";

export async function handleInteraction(interaction: Interaction) {
  if (interaction.isButton()) {
    const handled = await handleShareButton(interaction);

    if (handled) return;
  }

  if (!interaction.isChatInputCommand()) return;

  const command = commands.get(interaction.commandName);

  if (!command) {
    await interaction.reply({
      content: `Unknown command: ${interaction.commandName}`,
      ephemeral: true,
    });
    return;
  }

  await command.execute(interaction);
}
