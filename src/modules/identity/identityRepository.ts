import { db } from "../../database/db";

export interface UserIdentity {
  guildId: string;
  discordId: string;
  equippedTitleCode: string | null;
  currentJourney: string | null;
  campfireNote: string | null;
  visibilitySetting: "PUBLIC" | "PRIVATE";
}

export async function getIdentity(
  guildId: string,
  discordId: string
): Promise<UserIdentity | null> {
  const result = await db.query(
    `
    SELECT
      guild_id,
      discord_id,
      equipped_title_code,
      current_journey,
      campfire_note,
      visibility_setting
    FROM user_identity
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId]
  );

  if (result.rows.length === 0) {
    return null;
  }

  const row = result.rows[0];

  return {
    guildId: row.guild_id,
    discordId: row.discord_id,
    equippedTitleCode: row.equipped_title_code,
    currentJourney: row.current_journey,
    campfireNote: row.campfire_note,
    visibilitySetting: row.visibility_setting,
  };
}

export async function createIdentityIfMissing(
  guildId: string,
  discordId: string
): Promise<void> {
  await db.query(
    `
    INSERT INTO user_identity (
      guild_id,
      discord_id
    )
    VALUES ($1, $2)
    ON CONFLICT (guild_id, discord_id)
    DO NOTHING
    `,
    [guildId, discordId]
  );
}

export async function updateCurrentJourney(
  guildId: string,
  discordId: string,
  currentJourney: string
): Promise<void> {
  await db.query(
    `
    UPDATE user_identity
    SET
      current_journey = $3,
      updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId, currentJourney]
  );
}

export async function updateCampfireNote(
  guildId: string,
  discordId: string,
  campfireNote: string
): Promise<void> {
  await db.query(
    `
    UPDATE user_identity
    SET
      campfire_note = $3,
      updated_at = NOW()
    WHERE guild_id = $1
      AND discord_id = $2
    `,
    [guildId, discordId, campfireNote]
  );
}
