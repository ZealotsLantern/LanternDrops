import { db } from "../../database/db";
import { getUser } from "../../database/repositories/userRepository";
import { getTitleForLevel } from "../../database/repositories/levelRepository";

export async function getProfileData(guildId: string, discordId: string) {
  const user = await getUser(guildId, discordId);

  if (!user) {
    return null;
  }

  const title = await getTitleForLevel(guildId, user.level);

  const achievementsResult = await db.query(
    `
    SELECT
      a.achievement_code,
      a.name,
      a.description,
      a.category,
      a.rarity,
      ua.awarded_at
    FROM user_achievements ua
    JOIN achievements a
      ON a.guild_id = ua.guild_id
     AND a.achievement_code = ua.achievement_code
    WHERE ua.guild_id = $1
      AND ua.discord_id = $2
      AND a.hidden = FALSE
    ORDER BY ua.awarded_at DESC
    LIMIT 5
    `,
    [guildId, discordId]
  );

  const achievementCountResult = await db.query(
    `
    SELECT COUNT(*)::int AS count
    FROM user_achievements
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return {
    user,
    title: title?.title ?? "Wanderer",
    recentAchievements: achievementsResult.rows,
    achievementCount: achievementCountResult.rows[0]?.count ?? 0,
  };
}
