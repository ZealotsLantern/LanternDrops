import { EmbedBuilder } from "discord.js";

export function renderProfile(profile: any) {
  const recentAchievements =
    profile.recentAchievements.length > 0
      ? profile.recentAchievements
          .map(
            (achievement: any) =>
              `${achievement.icon} ${achievement.name}`
          )
          .join("\n")
      : "None yet";

  return new EmbedBuilder()
    .setTitle(`🏮 ${profile.username}`)
    .setDescription(`**${profile.title}**`)
    .addFields(
      {
        name: "📈 Progress",
        value:
          `Level: **${profile.level}**\n` +
          `XP: **${profile.xp}**\n` +
          `Lumens: **${profile.lumens}**`,
        inline: true,
      },
      {
        name: "🤝 Reputation",
        value: `${profile.reputation}`,
        inline: true,
      },
      {
        name: "🏆 Achievements",
        value: `${profile.achievementCount}`,
        inline: true,
      },
      {
        name: "Recent Achievements",
        value: recentAchievements,
      }
    )
    .setColor(0xf5b942);
}
