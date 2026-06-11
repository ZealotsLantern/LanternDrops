import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
} from "discord.js";

export type ShareContentType =
  | "profile"
  | "achievement"
  | "level"
  | "quest";

export function createSharePrompt(
  contentType: ShareContentType,
  ownerId: string,
  embed: EmbedBuilder,
  targetChannelId?: string | null
) {
  const targetSuffix = targetChannelId ? `:${targetChannelId}` : "";

  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId(`share_cancel:${contentType}:${ownerId}${targetSuffix}`)
      .setLabel("Keep Private")
      .setStyle(ButtonStyle.Secondary),

    new ButtonBuilder()
      .setCustomId(`share_public:${contentType}:${ownerId}${targetSuffix}`)
      .setLabel("Share Publicly")
      .setStyle(ButtonStyle.Primary)
  );

  return {
    content:
      "Preview ready. Would you like to share this publicly?\n" +
      "This prompt is only usable by you.",
    embeds: [embed],
    components: [row],
    ephemeral: true,
  };
}

export function createDisabledShareComponents() {
  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId("share_cancel_disabled")
      .setLabel("Keep Private")
      .setStyle(ButtonStyle.Secondary)
      .setDisabled(true),

    new ButtonBuilder()
      .setCustomId("share_public_disabled")
      .setLabel("Share Publicly")
      .setStyle(ButtonStyle.Primary)
      .setDisabled(true)
  );

  return [row];
}
