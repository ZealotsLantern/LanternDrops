BEGIN;

CREATE TABLE IF NOT EXISTS guild_lore_config (
  guild_id TEXT PRIMARY KEY,

  lore_cases_channel_id TEXT,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guild_lore_config_lore_cases_channel_id
  ON guild_lore_config(lore_cases_channel_id);

COMMIT;
