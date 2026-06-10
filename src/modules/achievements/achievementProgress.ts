import { db } from "../../database/db";
import { awardAchievement } from "./achievementService";

export async function incrementAchievementProgress(
  guildId: string,
  discordId: string,
  achievementCode: string,
  amount: number,
  targetAmount: number
) {
  const result = await db.query(
    `
    INSERT INTO achievement_progress (
      guild_id,
      discord_id,
      achievement_code,
      current_progress,
      updated_at
    )
    VALUES ($1, $2, $3, $4, NOW())
    ON CONFLICT (guild_id, discord_id, achievement_code)
    DO UPDATE SET
      current_progress = achievement_progress.current_progress + $4,
      updated_at = NOW()
    RETURNING current_progress
    `,
    [guildId, discordId, achievementCode, amount]
  );

  const currentProgress = result.rows[0].current_progress;

  if (currentProgress >= targetAmount) {
    return await awardAchievement(guildId, discordId, achievementCode);
  }

  return null;
}
