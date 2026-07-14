import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS, WATCHER_PHRASES } from "./embedStyles";

export function buildErrorEmbed(title: string, description: string): EmbedBuilder {
  return createBaseEmbed()
    .setColor(EMBED_COLORS.ERROR)
    .setTitle(title)
    .setDescription(`${description}\n\n${WATCHER_PHRASES.ERROR}`);
}
