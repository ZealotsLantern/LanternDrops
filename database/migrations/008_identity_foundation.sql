CREATE TABLE IF NOT EXISTS user_identity (
  guild_id TEXT NOT NULL,
  discord_id TEXT NOT NULL,
  equipped_title_code TEXT,
  current_journey TEXT,
  campfire_note TEXT,
  visibility_setting TEXT NOT NULL DEFAULT 'PUBLIC',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (guild_id, discord_id),

  CONSTRAINT user_identity_visibility_check
    CHECK (visibility_setting IN ('PUBLIC', 'PRIVATE')),

  CONSTRAINT user_identity_current_journey_length_check
    CHECK (current_journey IS NULL OR char_length(current_journey) <= 120),

  CONSTRAINT user_identity_campfire_note_length_check
    CHECK (campfire_note IS NULL OR char_length(campfire_note) <= 80)
);

CREATE TABLE IF NOT EXISTS user_titles (
  guild_id TEXT NOT NULL,
  discord_id TEXT NOT NULL,
  title_code TEXT NOT NULL,
  source_type TEXT NOT NULL,
  source_id TEXT,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (guild_id, discord_id, title_code)
);

CREATE TABLE IF NOT EXISTS user_memories (
  guild_id TEXT NOT NULL,
  discord_id TEXT NOT NULL,
  memory_code TEXT NOT NULL,
  source_type TEXT NOT NULL,
  source_id TEXT,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (guild_id, discord_id, memory_code)
);

CREATE TABLE IF NOT EXISTS user_companion_tags (
  guild_id TEXT NOT NULL,
  discord_id TEXT NOT NULL,
  tag_code TEXT NOT NULL,
  selected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (guild_id, discord_id, tag_code)
);

CREATE TABLE IF NOT EXISTS user_favorite_games (
  guild_id TEXT NOT NULL,
  discord_id TEXT NOT NULL,
  game_code TEXT NOT NULL,
  selected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  PRIMARY KEY (guild_id, discord_id, game_code)
);

CREATE INDEX IF NOT EXISTS idx_user_titles_user
  ON user_titles (guild_id, discord_id);

CREATE INDEX IF NOT EXISTS idx_user_memories_user
  ON user_memories (guild_id, discord_id);

CREATE INDEX IF NOT EXISTS idx_user_companion_tags_user
  ON user_companion_tags (guild_id, discord_id);

CREATE INDEX IF NOT EXISTS idx_user_favorite_games_user
  ON user_favorite_games (guild_id, discord_id);
