import { EmbedBuilder } from "discord.js";

export function renderAchievementUnlock(
  username: string,
  achievement: any
) {
  return new EmbedBuilder()
    .setTitle("🏆 Achievement Unlocked!")
    .setDescription(
      `**${username}** unlocked **${achievement.name}**!\n\n` +
      `${achievement.description}`
    )
    .addFields(
      {
        name: "Category",
        value: achievement.category ?? "General",
        inline: true,
      },
      {
        name: "Rarity",
        value: achievement.rarity ?? "Common",
        inline: true,
      },
      {
        name: "Rewards",
        value:
          `+${achievement.xp_reward ?? 0} XP\n` +
          `+${achievement.lumens_reward ?? 0} Lumens`,
        inline: true,
      }
    )
    .setColor(0xf5b942);
}
