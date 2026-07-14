import { EmbedBuilder } from "discord.js";
import { createBaseEmbed } from "./createBaseEmbed";
import { EMBED_COLORS, WATCHER_PHRASES } from "./embedStyles";
import { EMOJIS } from "../emojis";
import { TERMS } from "../terms";

export function buildShopEmbed(
  itemName: string,
  costLumens: number,
  description?: string
): EmbedBuilder {
  return createBaseEmbed()
    .setColor(EMBED_COLORS.SHOP)
    .setTitle(`${EMOJIS.SHOP} ${TERMS.MARKET} Purchase Complete`)
    .setDescription(
      `**${itemName}**\n${
        description ? `${description}\n\n` : ""
      }${costLumens} ${EMOJIS.LUMENS} ${TERMS.CURRENCY} spent.\n\n${WATCHER_PHRASES.PURCHASE_COMPLETE}`
    );
}
