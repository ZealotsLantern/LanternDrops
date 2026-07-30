import { db } from "../db";

export type GuildLoreConfig = {
  guild_id: string;
  lore_cases_channel_id: string | null;
  discovery_thread_id: string | null;
  created_at: Date;
  updated_at: Date;
};

export async function getGuildLoreConfig(
  guildId: string
): Promise<GuildLoreConfig | null> {
  const result = await db.query(
    `
    SELECT
      guild_id,
      lore_cases_channel_id,
      discovery_thread_id,
      created_at,
      updated_at
    FROM guild_lore_config
    WHERE guild_id = $1
    `,
    [guildId]
  );

  if (result.rows.length === 0) {
    return null;
  }

  return mapGuildLoreConfig(result.rows[0]);
}

export async function setLoreCasesChannelId(
  guildId: string,
  channelId: string
): Promise<GuildLoreConfig> {
  const result = await db.query(
    `
    INSERT INTO guild_lore_config (
      guild_id,
      lore_cases_channel_id
    )
    VALUES ($1, $2)
    ON CONFLICT (guild_id)
    DO UPDATE SET
      lore_cases_channel_id = EXCLUDED.lore_cases_channel_id,
      updated_at = NOW()
    RETURNING
      guild_id,
      lore_cases_channel_id,
      discovery_thread_id,
      created_at,
      updated_at
    `,
    [guildId, channelId]
  );

  return mapGuildLoreConfig(result.rows[0]);
}

export async function clearLoreCasesChannelId(
  guildId: string
): Promise<GuildLoreConfig> {
  const result = await db.query(
    `
    INSERT INTO guild_lore_config (
      guild_id,
      lore_cases_channel_id
    )
    VALUES ($1, NULL)
    ON CONFLICT (guild_id)
    DO UPDATE SET
      lore_cases_channel_id = NULL,
      updated_at = NOW()
    RETURNING
      guild_id,
      lore_cases_channel_id,
      discovery_thread_id,
      created_at,
      updated_at
    `,
    [guildId]
  );

  return mapGuildLoreConfig(result.rows[0]);
}

export async function setLoreDiscoveryThreadId(
  guildId: string,
  threadId: string
): Promise<GuildLoreConfig> {
  const result = await db.query(
    `
    INSERT INTO guild_lore_config (
      guild_id,
      discovery_thread_id
    )
    VALUES ($1, $2)
    ON CONFLICT (guild_id)
    DO UPDATE SET
      discovery_thread_id = EXCLUDED.discovery_thread_id,
      updated_at = NOW()
    RETURNING
      guild_id,
      lore_cases_channel_id,
      discovery_thread_id,
      created_at,
      updated_at
    `,
    [guildId, threadId]
  );

  return mapGuildLoreConfig(result.rows[0]);
}

export async function clearLoreDiscoveryThreadId(
  guildId: string
): Promise<GuildLoreConfig> {
  const result = await db.query(
    `
    INSERT INTO guild_lore_config (
      guild_id,
      discovery_thread_id
    )
    VALUES ($1, NULL)
    ON CONFLICT (guild_id)
    DO UPDATE SET
      discovery_thread_id = NULL,
      updated_at = NOW()
    RETURNING
      guild_id,
      lore_cases_channel_id,
      discovery_thread_id,
      created_at,
      updated_at
    `,
    [guildId]
  );

  return mapGuildLoreConfig(result.rows[0]);
}

function mapGuildLoreConfig(row: any): GuildLoreConfig {
  return {
    guild_id: row.guild_id,
    lore_cases_channel_id: row.lore_cases_channel_id,
    discovery_thread_id: row.discovery_thread_id,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}
