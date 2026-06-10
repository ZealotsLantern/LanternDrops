BEGIN;

ALTER TABLE achievement_progress
ALTER COLUMN guild_id TYPE text USING guild_id::text;

ALTER TABLE achievement_progress
ALTER COLUMN discord_id TYPE text USING discord_id::text;

COMMIT;
