import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS, WATCHER_PHRASES } from "./embedStyles";
import { EMOJIS } from "../emojis";
import { TERMS } from "../terms";

export function buildQuestEmbed(
  questName: string,
  description: string,
  rewardXP: number,
  rewardLumens: number
): EmbedBuilder {
  return createBaseEmbed()
    .setColor(EMBED_COLORS.QUEST)
    .setTitle(`${EMOJIS.QUEST} ${TERMS.QUEST} Complete`)
    .setDescription(
      `**${questName}**\n${description}\n\n+${rewardXP} ${TERMS.XP}\n+${rewardLumens} ${EMOJIS.LUMENS} ${TERMS.CURRENCY}\n\n${WATCHER_PHRASES.QUEST_COMPLETE}`
    );
}
