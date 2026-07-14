import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS } from "./embedStyles";
import { EMOJIS } from "../emojis";
import { TERMS } from "../terms";

export function buildProfileEmbed(profile: any): EmbedBuilder {
  const recentAchievements =
    profile.recentAchievements.length > 0
      ? profile.recentAchievements
          .map((achievement: any) => `${achievement.icon} ${achievement.name}`)
          .join("\n")
      : "None yet";

  return createBaseEmbed()
    .setColor(EMBED_COLORS.LANTERN_GOLD)
    .setTitle(`${EMOJIS.PROFILE} ${profile.username}`)
    .setDescription(`**${profile.title}**\n\nThe flame remembers.`)
    .addFields(
      {
        name: `📈 Progress`,
        value:
          `${TERMS.LEVEL}: **${profile.level}**\n` +
          `${TERMS.XP}: **${profile.xp}**\n` +
          `${EMOJIS.LUMENS} ${TERMS.CURRENCY}: **${profile.lumens}**`,
        inline: true,
      },
      {
        name: `${EMOJIS.REPUTATION} ${TERMS.REPUTATION}`,
        value: `${profile.reputation}`,
        inline: true,
      },
      {
        name: `${EMOJIS.ACHIEVEMENT} ${TERMS.ACHIEVEMENT}s`,
        value: `${profile.achievementCount}`,
        inline: true,
      },
      {
        name: `${EMOJIS.ACHIEVEMENT} Recent ${TERMS.ACHIEVEMENT}s`,
        value: recentAchievements,
      }
    );
}
