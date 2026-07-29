import {
  ChannelType,
  Client,
  EmbedBuilder,
} from "discord.js";

import { getGuildLoreConfig } from "../../database/repositories/loreConfigRepository";
import { getLoreCaseThreadId } from "./loreCaseService";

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

export type LoreCaseThreadUpdateInput = {
  client: Client;
  guildId: string;
  caseId: number;
  title: string;
  status: string;
  stage: string;
  summary: string;
  actorLabel: string;
};

export type LoreCaseThreadActionInput = {
  client: Client;
  guildId: string;
  caseId: number;
};

export async function archiveLoreCaseThread(
  input: LoreCaseThreadActionInput
): Promise<boolean> {
  try {
    const threadId = await getLoreCaseThreadId(
      input.guildId,
      input.caseId
    );

    if (!threadId) {
      console.warn(
        `Lore Case #${input.caseId} has no configured forum thread ID to archive.`
      );

      return false;
    }

    const channel = await input.client.channels.fetch(threadId);

    if (!channel || !channel.isThread()) {
      console.warn(
        `Discord channel ${threadId} for Lore Case #${input.caseId} is not a thread.`
      );

      return false;
    }

    if (channel.archived) {
      return true;
    }

    await channel.setArchived(
      true,
      `Lore Case #${input.caseId} closed`
    );

    return true;
  } catch (error) {
    console.error(
      `Failed to archive forum thread for Lore Case #${input.caseId}:`,
      error
    );

    return false;
  }
}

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

export async function sealLoreCaseThread(
  input: LoreCaseThreadActionInput
): Promise<boolean> {
  try {
    const threadId = await getLoreCaseThreadId(
      input.guildId,
      input.caseId
    );

    if (!threadId) {
      console.warn(
        `Lore Case #${input.caseId} has no configured forum thread ID to seal.`
      );

      return false;
    }

    const channel = await input.client.channels.fetch(threadId);

    if (!channel || !channel.isThread()) {
      console.warn(
        `Discord channel ${threadId} for Lore Case #${input.caseId} is not a thread.`
      );

      return false;
    }

    // A thread may need to be active before its lock state can be changed.
    if (channel.archived) {
      await channel.setArchived(
        false,
        `Preparing Lore Case #${input.caseId} for sealing`
      );
    }

    if (!channel.locked) {
      await channel.setLocked(
        true,
        `Lore Case #${input.caseId} finalized`
      );
    }

    await channel.setArchived(
      true,
      `Lore Case #${input.caseId} finalized`
    );

    return true;
  } catch (error) {
    console.error(
      `Failed to seal forum thread for Lore Case #${input.caseId}:`,
      error
    );

    return false;
  }
}

export async function postLoreCaseThreadUpdate(
  input: LoreCaseThreadUpdateInput
): Promise<boolean> {
  try {
    const threadId = await getLoreCaseThreadId(
      input.guildId,
      input.caseId
    );

    if (!threadId) {
      console.warn(
        `Lore Case #${input.caseId} has no configured forum thread ID.`
      );

      return false;
    }

    const channel = await input.client.channels.fetch(threadId);

    if (!channel || !channel.isThread()) {
      console.warn(
        `Discord channel ${threadId} for Lore Case #${input.caseId} is not a thread.`
      );

      return false;
    }

    if (channel.locked) {
      console.warn(
        `Forum thread ${threadId} for Lore Case #${input.caseId} is locked.`
      );

      return false;
    }

    if (channel.archived) {
      await channel.setArchived(
        false,
        `Lore Case #${input.caseId} lifecycle update`
      );
    }

    const embed = new EmbedBuilder()
      .setTitle(`📜 ${input.stage} — Lore Case #${input.caseId}`)
      .setDescription(input.summary)
      .addFields(
        {
          name: "Case",
          value: input.title,
          inline: true,
        },
        {
          name: "Status",
          value: input.status,
          inline: true,
        },
        {
          name: "Contributor",
          value: input.actorLabel,
          inline: true,
        }
      )
      .setFooter({
        text: "The flame remembers.",
      })
      .setTimestamp();

    await channel.send({
      embeds: [embed],
    });

    return true;
  } catch (error) {
    console.error(
      `Failed to post thread update for Lore Case #${input.caseId}:`,
      error
    );

    return false;
  }
}
