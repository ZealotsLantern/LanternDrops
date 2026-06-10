CREATE TABLE IF NOT EXISTS guild_settings (
  guild_id TEXT PRIMARY KEY,
  guild_name TEXT,
  currency_name TEXT NOT NULL DEFAULT 'Lumens',
  quest_name TEXT NOT NULL DEFAULT 'Quest',
  reputation_name TEXT NOT NULL DEFAULT 'Reputation',
  new_member_title TEXT NOT NULL DEFAULT 'Wanderer',
  welcome_enabled BOOLEAN NOT NULL DEFAULT true,
  voice_xp_enabled BOOLEAN NOT NULL DEFAULT true,
  patreon_enabled BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  guild_id TEXT NOT NULL,
  discord_id TEXT NOT NULL,
  username TEXT,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  lumens INTEGER NOT NULL DEFAULT 0,
  reputation INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (guild_id, discord_id)
);

CREATE TABLE IF NOT EXISTS level_titles (
  guild_id TEXT NOT NULL,
  level INTEGER NOT NULL,
  title TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (guild_id, level)
);

CREATE TABLE IF NOT EXISTS staff_permissions (
  guild_id TEXT NOT NULL,
  role_id TEXT NOT NULL,
  permission_group TEXT NOT NULL CHECK (
    permission_group IN ('founder', 'steward', 'moderator', 'member')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (guild_id, role_id)
);
