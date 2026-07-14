import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS, WATCHER_PHRASES } from "./embedStyles";
import { EMOJIS } from "../emojis";
import { TERMS } from "../terms";

export function buildDailyRewardEmbed(lumens: number): EmbedBuilder {
  return createBaseEmbed()
    .setColor(EMBED_COLORS.DAILY)
    .setTitle(`${EMOJIS.LUMENS} ${TERMS.DAILY_REWARD}`)
    .setDescription(
      `+${lumens} ${EMOJIS.LUMENS} ${TERMS.CURRENCY}\n\n${WATCHER_PHRASES.DAILY_REWARD}`
    );
}
