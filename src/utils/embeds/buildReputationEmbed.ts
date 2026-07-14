import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS, WATCHER_PHRASES } from "./embedStyles";
import { EMOJIS } from "../emojis";
import { TERMS } from "../terms";

export function buildReputationEmbed(
  giverName: string
): EmbedBuilder {
  return createBaseEmbed()
    .setColor(EMBED_COLORS.REPUTATION)
    .setTitle(`${EMOJIS.REPUTATION} ${TERMS.REPUTATION} Earned`)
    .setDescription(
      `Another member has acknowledged your presence.\n\nReceived from **${giverName}**.\n\n${WATCHER_PHRASES.REPUTATION_EARNED}`
    );
}
