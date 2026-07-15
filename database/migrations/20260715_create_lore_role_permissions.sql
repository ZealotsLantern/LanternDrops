BEGIN;

CREATE TABLE IF NOT EXISTS lore_role_permissions (
  id BIGSERIAL PRIMARY KEY,

  guild_id TEXT NOT NULL,
  role_id TEXT NOT NULL,
  lore_role TEXT NOT NULL,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT lore_role_permissions_unique UNIQUE (
    guild_id,
    role_id,
    lore_role
  )
);

UPDATE lore_role_permissions
SET lore_role = 'wayfarer'
WHERE lore_role = 'scout';

UPDATE lore_role_permissions
SET lore_role = 'steward'
WHERE lore_role = 'guide';

UPDATE lore_role_permissions
SET lore_role = 'hearthkeeper'
WHERE lore_role = 'host';

ALTER TABLE lore_role_permissions
DROP CONSTRAINT IF EXISTS lore_role_permissions_role_check;

ALTER TABLE lore_role_permissions
ADD CONSTRAINT lore_role_permissions_role_check CHECK (
  lore_role IN (
    'wanderer',
    'seeker',
    'wayfarer',
    'chronicler',
    'scholar',
    'steward',
    'bard',
    'hearthkeeper',
    'watcher'
  )
);

CREATE INDEX IF NOT EXISTS idx_lore_role_permissions_guild_id
  ON lore_role_permissions(guild_id);

CREATE INDEX IF NOT EXISTS idx_lore_role_permissions_role_id
  ON lore_role_permissions(role_id);

CREATE INDEX IF NOT EXISTS idx_lore_role_permissions_lore_role
  ON lore_role_permissions(lore_role);

COMMIT;
