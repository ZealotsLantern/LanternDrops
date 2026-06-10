INSERT INTO reward_categories (
  guild_id,
  code,
  name,
  description
)
VALUES
(
  '1513249593557778522',
  'TWITCH_REWARD',
  'Twitch Rewards',
  'Rewards connected to livestream activities.'
),
(
  '1513249593557778522',
  'PATREON_REWARD',
  'Patreon Rewards',
  'Patron-exclusive benefits.'
),
(
  '1513249593557778522',
  'EXTERNAL_REWARD',
  'External Rewards',
  'Rewards managed outside Discord.'
),
(
  '1513249593557778522',
  'MERCH_REWARD',
  'Merch Rewards',
  'Physical merchandise rewards.'
),
(
  '1513249593557778522',
  'GIFT_CARD_REWARD',
  'Gift Card Rewards',
  'Gift cards and giveaways.'
)
ON CONFLICT (guild_id, code)
DO NOTHING;


INSERT INTO reward_items (
  guild_id,
  category_code,
  code,
  name,
  description,
  cost_lumens,
  requires_staff_approval,
  is_repeatable,
  cooldown_days
)
VALUES
(
  '1513249593557778522',
  'TWITCH_REWARD',
  'STREAM_HIGHLIGHT',
  'Stream Highlight',
  'Featured status and stream perks for one week.',
  5000,
  FALSE,
  TRUE,
  7
)
ON CONFLICT (guild_id, code)
DO NOTHING;
