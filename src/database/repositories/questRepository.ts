import { db } from "../db";

export async function getQuestProgress(
  guildId: string,
  discordId: string
) {
  const result = await db.query(
    `
    SELECT *
    FROM user_quest_progress
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return result.rows;
}
