BEGIN;

ALTER TABLE lore_cases
ADD COLUMN IF NOT EXISTS discord_thread_id TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_lore_cases_guild_thread
  ON lore_cases(guild_id, discord_thread_id)
  WHERE discord_thread_id IS NOT NULL;

COMMIT;
