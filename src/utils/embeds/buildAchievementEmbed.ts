import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS, WATCHER_PHRASES } from "./embedStyles";
import { EMOJIS } from "../emojis";
import { TERMS } from "../terms";

export function buildAchievementEmbed(
  achievementName: string,
  description: string,
  rewardXP?: number,
  rewardLumens?: number
): EmbedBuilder {
  const rewards: string[] = [];

  if (rewardXP && rewardXP > 0) {
    rewards.push(`+${rewardXP} ${TERMS.XP}`);
  }

  if (rewardLumens && rewardLumens > 0) {
    rewards.push(
      `+${rewardLumens} ${EMOJIS.LUMENS} ${TERMS.CURRENCY}`
    );
  }

  return createBaseEmbed()
    .setColor(EMBED_COLORS.ACHIEVEMENT)
    .setTitle(
      `${EMOJIS.ACHIEVEMENT} ${TERMS.ACHIEVEMENT} Unlocked`
    )
    .setDescription(
      `**${achievementName}**\n${description}${
        rewards.length > 0
          ? `\n\n${rewards.join("\n")}`
          : ""
      }\n\n${WATCHER_PHRASES.ACHIEVEMENT_UNLOCKED}`
    );
}
