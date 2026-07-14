import { EmbedBuilder } from "discord.js";
import { WATCHER_FOOTER } from "./embedStyles";

export function createBaseEmbed(): EmbedBuilder {
  return new EmbedBuilder()
    .setFooter(WATCHER_FOOTER)
    .setTimestamp();
}
