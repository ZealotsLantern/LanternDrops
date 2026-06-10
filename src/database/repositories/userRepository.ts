import { db } from "../db";

export type UserRecord = {
  guild_id: string;
  discord_id: string;
  username: string | null;
  xp: number;
  level: number;
  lumens: number;
  reputation: number;
};

export async function getUser(
  guildId: string,
  discordId: string
): Promise<UserRecord | null> {
  const result = await db.query(
    `
    SELECT *
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return result.rows[0] ?? null;
}

export async function createUser(
  guildId: string,
  discordId: string,
  username: string
): Promise<void> {
  await db.query(
    `
    INSERT INTO users (
      guild_id,
      discord_id,
      username
    )
    VALUES ($1, $2, $3)
    ON CONFLICT (guild_id, discord_id)
    DO NOTHING
    `,
    [guildId, discordId, username]
  );
}

export async function addXP(
  guildId: string,
  discordId: string,
  amount: number
): Promise<void> {
  await db.query(
    `
    UPDATE users
    SET xp = xp + $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId, amount]
  );
}
export async function getUserLevel(
  guildId: string,
  discordId: string
): Promise<number> {
  const result = await db.query(
    `
    SELECT level
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return result.rows[0]?.level ?? 1;
}

export async function updateLevel(
  guildId: string,
  discordId: string,
  level: number
): Promise<void> {
  await db.query(
    `
    UPDATE users
    SET level = $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId, level]
  );
}
export async function getUserXP(
  guildId: string,
  discordId: string
): Promise<number> {
  const result = await db.query(
    `
    SELECT xp
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return result.rows[0]?.xp ?? 0;
}
export async function getUserLumens(
  guildId: string,
  discordId: string
): Promise<number> {
  const result = await db.query(
    `
    SELECT lumens
    FROM users
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  return result.rows[0]?.lumens ?? 0;
}

export async function addLumens(
  guildId: string,
  discordId: string,
  amount: number
): Promise<void> {
  await db.query(
    `
    UPDATE users
    SET lumens = lumens + $3,
        updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId, amount]
  );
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
