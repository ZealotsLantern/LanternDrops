import { db } from "../db";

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

return (result.rowCount ?? 0) > 0;
}

export async function awardAchievement(
  guildId: string,
  discordId: string,
  achievementCode: string
): Promise<void> {
  await db.query(
    `
    INSERT INTO user_achievements (
      guild_id,
      discord_id,
      achievement_code
    )
    VALUES ($1, $2, $3)
    ON CONFLICT (guild_id, discord_id, achievement_code)
    DO NOTHING
    `,
    [guildId, discordId, achievementCode]
  );
}

export async function getAchievement(
  guildId: string,
  achievementCode: string
) {
  const result = await db.query(
    `
    SELECT *
    FROM achievements
    WHERE guild_id = $1
      AND code = $2
    `,
    [guildId, achievementCode]
  );

  return result.rows[0] ?? null;
}
