import { db } from "../../database/db";

export async function hasMemory(
  guildId: string,
  discordId: string,
  memoryCode: string
): Promise<boolean> {
  const result = await db.query(
    `
    SELECT 1
    FROM user_memories
    WHERE guild_id = $1
      AND discord_id = $2
      AND memory_code = $3
    LIMIT 1
    `,
    [guildId, discordId, memoryCode]
  );

  return result.rows.length > 0;
}

export async function grantMemory(
  guildId: string,
  discordId: string,
  memoryCode: string,
  sourceType: string,
  sourceId?: string
): Promise<boolean> {
  const result = await db.query(
    `
    INSERT INTO user_memories (
      guild_id,
      discord_id,
      memory_code,
      source_type,
      source_id
    )
    VALUES ($1, $2, $3, $4, $5)
    ON CONFLICT (guild_id, discord_id, memory_code)
    DO NOTHING
    RETURNING memory_code
    `,
    [guildId, discordId, memoryCode, sourceType, sourceId ?? null]
  );

  return result.rows.length > 0;
}

export async function getUserMemories(
  guildId: string,
  discordId: string
): Promise<string[]> {
  const result = await db.query(
    `
    SELECT memory_code
    FROM user_memories
    WHERE guild_id = $1
      AND discord_id = $2
    ORDER BY earned_at ASC
    `,
    [guildId, discordId]
  );

  return result.rows.map((row) => row.memory_code);
}

