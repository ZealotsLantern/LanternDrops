import { db } from "../../database/db";

export async function hasTitle(
  guildId: string,
  discordId: string,
  titleCode: string
): Promise<boolean> {
  const result = await db.query(
    `
    SELECT 1
    FROM user_titles
    WHERE guild_id = $1
      AND discord_id = $2
      AND title_code = $3
    LIMIT 1
    `,
    [guildId, discordId, titleCode]
  );

  return result.rows.length > 0;
}

export async function unlockTitle(
  guildId: string,
  discordId: string,
  titleCode: string,
  sourceType: string,
  sourceId?: string
): Promise<boolean> {
  const result = await db.query(
    `
    INSERT INTO user_titles (
      guild_id,
      discord_id,
      title_code,
      source_type,
      source_id
    )
    VALUES ($1, $2, $3, $4, $5)
    ON CONFLICT (guild_id, discord_id, title_code)
    DO NOTHING
    RETURNING title_code
    `,
    [guildId, discordId, titleCode, sourceType, sourceId ?? null]
  );

  return result.rows.length > 0;
}


export async function getUnlockedTitles(
  guildId: string,
  discordId: string
): Promise<string[]> {
  const result = await db.query(
    `
    SELECT title_code
    FROM user_titles
    WHERE guild_id = $1
      AND discord_id = $2
    ORDER BY unlocked_at ASC
    `,
    [guildId, discordId]
  );

  return result.rows.map((row) => row.title_code);
}

export async function equipTitle(
  guildId: string,
  discordId: string,
  titleCode: string
): Promise<void> {
  await db.query(
    `
    UPDATE user_identity
    SET
      equipped_title_code = $3,
      updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId, titleCode]
  );
}

export async function getEquippedTitle(
  guildId: string,
  discordId: string
): Promise<string | null> {
  const result = await db.query(
    `
    SELECT equipped_title_code
    FROM user_identity
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return result.rows[0]?.equipped_title_code ?? null;
}
