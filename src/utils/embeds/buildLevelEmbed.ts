import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS, WATCHER_PHRASES } from "./embedStyles";
import { EMOJIS } from "../emojis";

export function buildLevelEmbed(
  username: string,
  level: number,
  titleName: string
): EmbedBuilder {
  return createBaseEmbed()
    .setColor(EMBED_COLORS.LANTERN_GOLD)
    .setTitle(`${EMOJIS.LEVEL} Level Reached`)
    .setDescription(
      `**${username}** reached **Level ${level}**.\n\n**${titleName}**\n\n${WATCHER_PHRASES.LEVEL_UP}`
    );
}
