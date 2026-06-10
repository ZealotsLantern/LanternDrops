INSERT INTO guild_settings (
  guild_id,
  guild_name,
  currency_name,
  quest_name,
  reputation_name,
  new_member_title
)
VALUES (
  '1513249593557778522',
  'The Zealot''s Lantern',
  'Lumens',
  'Quest',
  'Reputation',
  'Wanderer'
)
ON CONFLICT (guild_id) DO UPDATE SET
  guild_name = EXCLUDED.guild_name,
  currency_name = EXCLUDED.currency_name,
  quest_name = EXCLUDED.quest_name,
  reputation_name = EXCLUDED.reputation_name,
  new_member_title = EXCLUDED.new_member_title,
  updated_at = NOW();

INSERT INTO level_titles (guild_id, level, title)
VALUES
  ('1513249593557778522', 1, 'Wanderer'),
  ('1513249593557778522', 5, 'Lantern Bearer'),
  ('1513249593557778522', 10, 'Pilgrim'),
  ('1513249593557778522', 25, 'Keeper'),
  ('1513249593557778522', 50, 'Warden'),
  ('1513249593557778522', 75, 'Zealot'),
  ('1513249593557778522', 100, 'Ascendant')
ON CONFLICT (guild_id, level) DO UPDATE SET
  title = EXCLUDED.title;
