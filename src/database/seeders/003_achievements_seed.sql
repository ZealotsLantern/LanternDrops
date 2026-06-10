INSERT INTO achievements (
    guild_id,
    code,
    name,
    description,
    xp_reward,
    lumens_reward,
    is_hidden
)
VALUES
(
    '1513249593557778522',
    'FIRST_STEPS',
    'First Steps',
    'Send your first message.',
    50,
    25,
    FALSE
),
(
    '1513249593557778522',
    'LANTERN_KEEPER',
    'Lantern Keeper',
    'Reach Level 10.',
    500,
    250,
    FALSE
),
(
    '1513249593557778522',
    'VOICE_WANDERER',
    'Voice Wanderer',
    'Spend time in voice channels.',
    250,
    100,
    FALSE
),
(
    '1513249593557778522',
    'QUEST_MASTER',
    'Quest Master',
    'Complete numerous quests.',
    1000,
    500,
    FALSE
),
(
    '1513249593557778522',
    'COMMUNITY_PILLAR',
    'Community Pillar',
    'Become a cornerstone of the community.',
    2500,
    1000,
    TRUE
)
ON CONFLICT (guild_id, code)
DO NOTHING;
