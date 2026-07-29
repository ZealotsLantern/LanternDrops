import {
  ChannelType,
  Client,
  EmbedBuilder,
} from "discord.js";

import { getGuildLoreConfig } from "../../database/repositories/loreConfigRepository";

export type LoreCasePostInput = {
  client: Client;
  guildId: string;
  caseId: number;
  title: string;
  status: string;
  stage: string;
  summary: string;
  actorLabel: string;
};

export async function postLoreCaseUpdate(
  input: LoreCasePostInput
): Promise<string | null> {
  try {
    const config = await getGuildLoreConfig(input.guildId);

    if (!config?.lore_cases_channel_id) {
return null;
    }

    const channel = await input.client.channels.fetch(
      config.lore_cases_channel_id
    );

    if (!channel) {
      console.warn(
        `Lore Case channel ${config.lore_cases_channel_id} could not be found.`
      );

return null;
    }

    const embed = new EmbedBuilder()
      .setTitle(`📜 Lore Case #${input.caseId}: ${input.title}`)
      .setDescription(input.summary)
      .addFields(
        {
          name: "Stage",
          value: input.stage,
          inline: true,
        },
        {
          name: "Status",
          value: input.status,
          inline: true,
        },
        {
          name: "Submitted By",
          value: input.actorLabel,
          inline: true,
        }
      )
      .setFooter({
        text: "The flame remembers.",
      })
      .setTimestamp();

if (channel.type === ChannelType.GuildForum) {
  const thread = await channel.threads.create({
    name: `Lore Case #${input.caseId}: ${input.title}`.slice(0, 100),
    message: {
      embeds: [embed],
    },
  });

  return thread.id;
}

if (
  channel.type === ChannelType.GuildText ||
  channel.type === ChannelType.GuildAnnouncement
) {
  await channel.send({
    embeds: [embed],
  });

return null;
}

console.warn(
  `Lore Case channel ${config.lore_cases_channel_id} is not a supported channel type.`
);

return null;

  } catch (error) {
    console.error("Failed to post Lore Case update:", error);
return null;
  }
}
