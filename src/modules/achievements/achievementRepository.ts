import { db } from "../../database/db";

export async function hasAchievement(
  guildId: string,
  discordId: string,
  achievementCode: string
): Promise<boolean> {
  const result = await db.query(
    `
    SELECT 1
    FROM user_achievements
    WHERE guild_id = $1
      AND discord_id = $2
      AND achievement_code = $3
    `,
    [guildId, discordId, achievementCode]
  );

  return result.rowCount !== 0;
}
