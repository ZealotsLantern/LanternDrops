import { db } from "../db";

export async function createRedemption(
  guildId: string,
  discordId: string,
  rewardCode: string,
  costLumens: number
): Promise<void> {
  await db.query(
    `
    INSERT INTO user_redemptions (
      guild_id,
      discord_id,
      reward_code,
      cost_lumens
    )
    VALUES ($1, $2, $3, $4)
    `,
    [guildId, discordId, rewardCode, costLumens]
  );
}
export async function getUserRedemptions(
  guildId: string,
  discordId: string
) {
  const result = await db.query(
    `
    SELECT
      reward_code,
      cost_lumens,
      status,
      created_at,
      updated_at
    FROM user_redemptions
    WHERE guild_id = $1
      AND discord_id = $2
    ORDER BY created_at DESC
    LIMIT 10
    `,
    [guildId, discordId]
  );

  return result.rows;
}
