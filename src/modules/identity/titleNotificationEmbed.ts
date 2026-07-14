import { EmbedBuilder } from "discord.js";

export function buildTitleUnlockedEmbed(
  titleName: string,
  titleDescription: string
): EmbedBuilder {
  return new EmbedBuilder()
    .setTitle("✨ New Title Unlocked")
    .setDescription(
      `# ${titleName}\n` +
        `_${titleDescription}_\n\n` +
        `Every traveler begins somewhere.\n\n` +
        `By sharing a piece of yourself with fellow travelers, you have taken your first step around the fire.`
    )
    .setFooter({
      text: "The flame remembers.",
    });
}
