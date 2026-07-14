BEGIN;

CREATE TABLE IF NOT EXISTS lore_cases (
  id BIGSERIAL PRIMARY KEY,

  guild_id TEXT NOT NULL,
  case_number INTEGER NOT NULL,

  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'UNVERIFIED',

  short_summary TEXT,

  created_by_discord_id TEXT NOT NULL,
  closed_by_discord_id TEXT,

  continued_case_id BIGINT REFERENCES lore_cases(id) ON DELETE SET NULL,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  closed_at TIMESTAMPTZ,

  CONSTRAINT lore_cases_status_check CHECK (
    status IN (
      'UNVERIFIED',
      'VERIFIED',
      'RECORDED',
      'UNDER_INTERPRETATION',
      'EXPLAINED',
      'INTRODUCED',
      'ARCHIVED',
      'UNRESOLVED',
      'CONTINUED',
      'MERGED',
      'DISMISSED'
    )
  ),

  CONSTRAINT lore_cases_guild_case_number_unique UNIQUE (guild_id, case_number)
);

CREATE INDEX IF NOT EXISTS idx_lore_cases_guild_id
  ON lore_cases(guild_id);

CREATE INDEX IF NOT EXISTS idx_lore_cases_status
  ON lore_cases(status);

CREATE INDEX IF NOT EXISTS idx_lore_cases_guild_status
  ON lore_cases(guild_id, status);

CREATE TABLE IF NOT EXISTS lore_case_entries (
  id BIGSERIAL PRIMARY KEY,

  lore_case_id BIGINT NOT NULL REFERENCES lore_cases(id) ON DELETE CASCADE,

  guild_id TEXT NOT NULL,

  entry_type TEXT NOT NULL,
  content TEXT NOT NULL,

  source_url TEXT,
  discord_channel_id TEXT,
  discord_message_id TEXT,

  created_by_discord_id TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT lore_case_entries_type_check CHECK (
    entry_type IN (
      'DISCOVERY',
      'VERIFICATION',
      'RECORD',
      'INTERPRETATION',
      'EXPLANATION',
      'INTRODUCTION',
      'RESOLUTION',
      'NOTE'
    )
  )
);

CREATE INDEX IF NOT EXISTS idx_lore_case_entries_case_id
  ON lore_case_entries(lore_case_id);

CREATE INDEX IF NOT EXISTS idx_lore_case_entries_guild_id
  ON lore_case_entries(guild_id);

CREATE INDEX IF NOT EXISTS idx_lore_case_entries_type
  ON lore_case_entries(entry_type);

COMMIT;
