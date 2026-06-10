CREATE TABLE IF NOT EXISTS reward_categories (
  id SERIAL PRIMARY KEY,
  guild_id TEXT NOT NULL,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (guild_id, code)
);

CREATE TABLE IF NOT EXISTS reward_items (
  id SERIAL PRIMARY KEY,
  guild_id TEXT NOT NULL,
  category_code TEXT NOT NULL,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  cost_lumens INTEGER NOT NULL,
  requires_staff_approval BOOLEAN NOT NULL DEFAULT false,
  is_repeatable BOOLEAN NOT NULL DEFAULT true,
  cooldown_days INTEGER,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (guild_id, code)
);

CREATE TABLE IF NOT EXISTS user_redemptions (
  id SERIAL PRIMARY KEY,
  guild_id TEXT NOT NULL,
  discord_id TEXT NOT NULL,
  reward_code TEXT NOT NULL,
  cost_lumens INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'approved', 'rejected', 'fulfilled', 'cancelled')
  ),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
