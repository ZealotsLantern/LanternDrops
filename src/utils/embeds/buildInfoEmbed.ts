import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS } from "./embedStyles";

export function buildInfoEmbed(title: string, description: string): EmbedBuilder {
  return createBaseEmbed()
    .setColor(EMBED_COLORS.INFO)
    .setTitle(title)
    .setDescription(description);
}
