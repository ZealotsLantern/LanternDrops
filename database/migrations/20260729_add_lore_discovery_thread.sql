BEGIN;

ALTER TABLE guild_lore_config
  ADD COLUMN IF NOT EXISTS discovery_thread_id TEXT;

CREATE INDEX IF NOT EXISTS idx_guild_lore_config_discovery_thread_id
  ON guild_lore_config(discovery_thread_id);

COMMIT;
