import { db } from "../../database/db";
import {
  AddLoreCaseEntryInput,
  CreateLoreCaseInput,
  LoreCase,
  LoreCaseEntry,
  LoreCaseStatus,
  UpdateLoreCaseStatusInput,
} from "./loreCaseTypes";

const FINAL_LORE_CASE_STATUSES: LoreCaseStatus[] = [
  "ARCHIVED",
  "UNRESOLVED",
  "CONTINUED",
  "MERGED",
  "DISMISSED",
];

function mapLoreCase(row: any): LoreCase {
  return {
    id: String(row.id),
    guildId: row.guild_id,
    caseNumber: Number(row.case_number),
    title: row.title,
    status: row.status,
    shortSummary: row.short_summary,
    createdByDiscordId: row.created_by_discord_id,
    closedByDiscordId: row.closed_by_discord_id,
    continuedCaseId: row.continued_case_id ? String(row.continued_case_id) : null,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    closedAt: row.closed_at,
  };
}

function mapLoreCaseEntry(row: any): LoreCaseEntry {
  return {
    id: String(row.id),
    loreCaseId: String(row.lore_case_id),
    guildId: row.guild_id,
    entryType: row.entry_type,
    content: row.content,
    sourceUrl: row.source_url,
    discordChannelId: row.discord_channel_id,
    discordMessageId: row.discord_message_id,
    createdByDiscordId: row.created_by_discord_id,
    createdAt: row.created_at,
  };
}

export async function createLoreCase(input: CreateLoreCaseInput): Promise<LoreCase> {
  const client = await db.connect();

  try {
    await client.query("BEGIN");

    await client.query("SELECT pg_advisory_xact_lock(hashtext($1))", [
      input.guildId,
    ]);

    const nextCaseResult = await client.query(
      `
      SELECT COALESCE(MAX(case_number), 0) + 1 AS next_case_number
      FROM lore_cases
      WHERE guild_id = $1
      `,
      [input.guildId]
    );

    const caseNumber = Number(nextCaseResult.rows[0].next_case_number);

    const caseResult = await client.query(
      `
      INSERT INTO lore_cases (
        guild_id,
        case_number,
        title,
        status,
        short_summary,
        created_by_discord_id
      )
      VALUES ($1, $2, $3, 'UNVERIFIED', $4, $5)
      RETURNING *
      `,
      [
        input.guildId,
        caseNumber,
        input.title,
        input.shortSummary ?? null,
        input.createdByDiscordId,
      ]
    );

    const loreCase = mapLoreCase(caseResult.rows[0]);

    await client.query(
      `
      INSERT INTO lore_case_entries (
        lore_case_id,
        guild_id,
        entry_type,
        content,
        source_url,
        discord_channel_id,
        discord_message_id,
        created_by_discord_id
      )
      VALUES ($1, $2, 'DISCOVERY', $3, $4, $5, $6, $7)
      `,
      [
        loreCase.id,
        input.guildId,
        input.discovery,
        input.sourceUrl ?? null,
        input.discordChannelId ?? null,
        input.discordMessageId ?? null,
        input.createdByDiscordId,
      ]
    );

    await client.query("COMMIT");

    return loreCase;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

export async function addLoreCaseEntry(
  input: AddLoreCaseEntryInput
): Promise<LoreCaseEntry> {
  const result = await db.query(
    `
    INSERT INTO lore_case_entries (
      lore_case_id,
      guild_id,
      entry_type,
      content,
      source_url,
      discord_channel_id,
      discord_message_id,
      created_by_discord_id
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
    `,
    [
      input.loreCaseId,
      input.guildId,
      input.entryType,
      input.content,
      input.sourceUrl ?? null,
      input.discordChannelId ?? null,
      input.discordMessageId ?? null,
      input.createdByDiscordId,
    ]
  );

  await db.query(
    `
    UPDATE lore_cases
    SET updated_at = NOW()
    WHERE id = $1
      AND guild_id = $2
    `,
    [input.loreCaseId, input.guildId]
  );

  return mapLoreCaseEntry(result.rows[0]);
}

export async function updateLoreCaseStatus(
  input: UpdateLoreCaseStatusInput
): Promise<LoreCase | null> {
  const isFinalStatus = FINAL_LORE_CASE_STATUSES.includes(input.status);

  const result = await db.query(
    `
    UPDATE lore_cases
    SET
      status = $3,
      closed_by_discord_id = CASE
        WHEN $4::boolean THEN COALESCE($5, closed_by_discord_id)
        ELSE closed_by_discord_id
      END,
      continued_case_id = COALESCE($6, continued_case_id),
      closed_at = CASE
        WHEN $4::boolean THEN COALESCE(closed_at, NOW())
        ELSE closed_at
      END,
      updated_at = NOW()
    WHERE id = $1
      AND guild_id = $2
    RETURNING *
    `,
    [
      input.loreCaseId,
      input.guildId,
      input.status,
      isFinalStatus,
      input.closedByDiscordId ?? null,
      input.continuedCaseId ?? null,
    ]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return mapLoreCase(result.rows[0]);
}

export async function getLoreCaseByNumber(
  guildId: string,
  caseNumber: number
): Promise<LoreCase | null> {
  const result = await db.query(
    `
    SELECT *
    FROM lore_cases
    WHERE guild_id = $1
      AND case_number = $2
    `,
    [guildId, caseNumber]
  );

  if (result.rowCount === 0) {
    return null;
  }

  return mapLoreCase(result.rows[0]);
}

export async function getLoreCaseEntries(
  guildId: string,
  loreCaseId: string
): Promise<LoreCaseEntry[]> {
  const result = await db.query(
    `
    SELECT *
    FROM lore_case_entries
    WHERE guild_id = $1
      AND lore_case_id = $2
    ORDER BY created_at ASC, id ASC
    `,
    [guildId, loreCaseId]
  );

  return result.rows.map(mapLoreCaseEntry);
}

export async function listLoreCases(
  guildId: string,
  status?: LoreCaseStatus,
  limit = 10
): Promise<LoreCase[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 25);

  const result = await db.query(
    `
    SELECT *
    FROM lore_cases
    WHERE guild_id = $1
      AND ($2::text IS NULL OR status = $2)
    ORDER BY updated_at DESC
    LIMIT $3
    `,
    [guildId, status ?? null, safeLimit]
  );

  return result.rows.map(mapLoreCase);
}

export async function setLoreCaseThreadId(
  guildId: string,
  caseNumber: number,
  threadId: string
): Promise<boolean> {
  const result = await db.query(
    `
    UPDATE lore_cases
    SET
      discord_thread_id = $3,
      updated_at = NOW()
    WHERE guild_id = $1
      AND case_number = $2
    `,
    [guildId, caseNumber, threadId]
  );

  return (result.rowCount ?? 0) > 0;
}

export async function getLoreCaseThreadId(
  guildId: string,
  caseNumber: number
): Promise<string | null> {
  const result = await db.query(
    `
    SELECT discord_thread_id
    FROM lore_cases
    WHERE guild_id = $1
      AND case_number = $2
    LIMIT 1
    `,
    [guildId, caseNumber]
  );

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0].discord_thread_id ?? null;
}
