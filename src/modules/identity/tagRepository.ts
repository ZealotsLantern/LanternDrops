import { db } from "../../database/db";

export async function getCompanionTags(
  guildId: string,
  discordId: string
): Promise<string[]> {
  const result = await db.query(
    `
    SELECT tag_code
    FROM user_companion_tags
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return result.rows.map(
    (row) => row.tag_code
  );
}

export async function setCompanionTags(
  guildId: string,
  discordId: string,
  tagCodes: string[]
): Promise<void> {
  await db.query(
    `
    DELETE FROM user_companion_tags
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  for (const tagCode of tagCodes) {
    await db.query(
      `
      INSERT INTO user_companion_tags (
        guild_id,
        discord_id,
        tag_code
      )
      VALUES ($1, $2, $3)
      `,
      [guildId, discordId, tagCode]
    );
  }
}
