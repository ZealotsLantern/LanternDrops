import { db } from "../db";

export type RewardItem = {
  code: string;
  name: string;
  description: string | null;
  cost_lumens: number;
  cooldown_days: number | null;
};

export async function getActiveRewards(
  guildId: string
): Promise<RewardItem[]> {
  const result = await db.query(
    `
    SELECT
      code,
      name,
      description,
      cost_lumens,
      cooldown_days
    FROM reward_items
    WHERE guild_id = $1
      AND is_active = true
    ORDER BY cost_lumens ASC
    `,
    [guildId]
  );

  return result.rows;
}
export async function getRewardByCode(
  guildId: string,
  code: string
) {
  const result = await db.query(
    `
    SELECT *
    FROM reward_items
    WHERE guild_id = $1
      AND code = $2
      AND is_active = true
    `,
    [guildId, code]
  );

  return result.rows[0] ?? null;
}
export async function removeLumens(
  guildId: string,
  discordId: string,
  amount: number
): Promise<void> {
  await db.query(
    `
    UPDATE users
    SET lumens = lumens - $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId, amount]
  );
}
