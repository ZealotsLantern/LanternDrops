import { db } from "../db";

export type GuildSettings = {
  guild_id: string;
  guild_name: string | null;
  currency_name: string;
  quest_name: string;
  reputation_name: string;
  new_member_title: string;
  welcome_enabled: boolean;
  voice_xp_enabled: boolean;
  patreon_enabled: boolean;
};

export async function getGuildSettings(
  guildId: string
): Promise<GuildSettings | null> {
  const result = await db.query(
    `
    SELECT
      guild_id,
      guild_name,
      currency_name,
      quest_name,
      reputation_name,
      new_member_title,
      welcome_enabled,
      voice_xp_enabled,
      patreon_enabled
    FROM guild_settings
    WHERE guild_id = $1
    `,
    [guildId]
  );

  return result.rows[0] ?? null;
}
