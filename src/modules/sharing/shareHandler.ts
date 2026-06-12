import {
  ButtonInteraction,
  MessageFlags,
} from "discord.js";

import { createDisabledShareComponents } from "./sharePrompt";
import { CHANNELS } from "../../config/channels";

export async function handleShareButton(interaction: ButtonInteraction) {
const [action, contentType, ownerId, targetChannelId] =
  interaction.customId.split(":");

  if (!action.startsWith("share")) {
    return false;
  }

  if (!ownerId || interaction.user.id !== ownerId) {
    await interaction.reply({
      content: "This share prompt does not belong to you.",
      flags: MessageFlags.Ephemeral,
    });
    return true;
  }

  if (action === "share_cancel") {
    await interaction.update({
      content: "Kept private.",
      components: createDisabledShareComponents(),
    });
    return true;
  }

  if (action === "share_public") {
    const embed = interaction.message.embeds[0];

    if (!embed) {
      await interaction.update({
        content: "Unable to share. No preview was found.",
        components: createDisabledShareComponents(),
      });
      return true;
    }

let channel = interaction.channel;

if (targetChannelId) {
  const targetChannel =
    await interaction.client.channels.fetch(targetChannelId);

  if (targetChannel && targetChannel.isSendable()) {
    channel = targetChannel;
  }
}

if (!channel || !channel.isSendable()) {
  await interaction.update({
    content: "Unable to share in this channel.",
    components: createDisabledShareComponents(),
  });

  return true;
}

await channel.send({
  content: `${interaction.user} shared their ${contentType}.`,
  embeds: [embed],
});

await interaction.update({
  content: "Shared publicly.",
  components: createDisabledShareComponents(),
});

return true;
}

return false;
}
