import { db } from "../db";

export type LevelTitle = {
  guild_id: string;
  level: number;
  title: string;
};

export async function getTitleForLevel(
  guildId: string,
  level: number
): Promise<LevelTitle | null> {
  const result = await db.query(
    `
    SELECT guild_id, level, title
    FROM level_titles
    WHERE guild_id = $1
      AND level <= $2
    ORDER BY level DESC
    LIMIT 1
    `,
    [guildId, level]
  );

  return result.rows[0] ?? null;
}

export async function getAllLevelTitles(
  guildId: string
): Promise<LevelTitle[]> {
  const result = await db.query(
    `
    SELECT guild_id, level, title
    FROM level_titles
    WHERE guild_id = $1
    ORDER BY level ASC
    `,
    [guildId]
  );

  return result.rows;
}
