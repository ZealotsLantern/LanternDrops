import { EmbedBuilder } from "discord.js";

export function renderQuestComplete(username: string, quest: any) {
  return new EmbedBuilder()
    .setTitle("📜 Quest Complete!")
    .setDescription(
      `**${username}** completed **${quest.name}**!\n\n` +
      `${quest.description}`
    )
    .addFields({
      name: "Rewards",
      value:
        `+${quest.rewardXP} XP\n` +
        `+${quest.rewardLumens} Lumens`,
      inline: true,
    })
    .setColor(0xf5b942);
}
