import {
  ChatInputCommandInteraction,
  GuildMember,
  MessageFlags,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from "discord.js";

import {
  addLoreCaseEntry,
  createLoreCase,
  getLoreCaseByNumber,
  getLoreCaseEntries,
  getLoreCaseThreadId,
  listLoreCases,
  setLoreCaseThreadId,
  updateLoreCaseStatus,
} from "../../modules/lore/loreCaseService";


import {
  isLoreCaseStatus,
  LoreCaseEntryType,
  LoreCaseStatus,
} from "../../modules/lore/loreCaseTypes";

import { canPerformLoreAction } from "../../modules/lore/lorePermissions";
import { LoreRole } from "../../database/repositories/loreRolePermissionRepository";
import { getGuildLoreConfig } from "../../database/repositories/loreConfigRepository";
import {
  postLoreCaseThreadUpdate,
  postLoreCaseUpdate,
  sealLoreCaseThread,
} from "../../modules/lore/loreCasePostingService";

const FINAL_LORE_CASE_STATUSES = [
  "ARCHIVED",
  "UNRESOLVED",
  "MERGED",
  "DISMISSED",
];

function getGuildMember(interaction: ChatInputCommandInteraction): GuildMember | null {
  if (interaction.member instanceof GuildMember) {
    return interaction.member;
  }

  return null;
}

async function requireLorePermission(
  interaction: ChatInputCommandInteraction,
  allowedLoreRoles: LoreRole[],
  denialMessage: string
): Promise<boolean> {
  if (!interaction.guild) {
    return false;
  }

  const member = getGuildMember(interaction);

  if (!member) {
    await interaction.reply({
      content: "Unable to confirm your server permissions.",
      flags: MessageFlags.Ephemeral,
    });

    return false;
  }

  const allowed = await canPerformLoreAction(
    interaction.guild.id,
    member,
    allowedLoreRoles
  );

  if (!allowed) {
    await interaction.reply({
      content: denialMessage,
      flags: MessageFlags.Ephemeral,
    });

    return false;
  }

  return true;
}

function isFinalLoreCaseStatus(status: string): boolean {
  return FINAL_LORE_CASE_STATUSES.includes(status);
}

export const data = new SlashCommandBuilder()
  .setName("lore")
  .setDescription("Discover, develop, and preserve Lantern lore cases.")
  .addSubcommand((subcommand) =>
    subcommand
      .setName("discover")
      .setDescription("Create a new lore case from a raw discovery.")
      .addStringOption((option) =>
        option
          .setName("title")
          .setDescription("The title of the lore case.")
          .setRequired(true)
          .setMaxLength(120)
      )
      .addStringOption((option) =>
        option
          .setName("discovery")
          .setDescription("What was discovered?")
          .setRequired(true)
          .setMaxLength(1000)
      )
      .addStringOption((option) =>
        option
          .setName("summary")
          .setDescription("Optional short summary.")
          .setRequired(false)
          .setMaxLength(240)
      )
      .addStringOption((option) =>
        option
          .setName("source")
          .setDescription("Optional source URL.")
          .setRequired(false)
          .setMaxLength(500)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("verify")
      .setDescription("Scout step: verify a lore case source or context.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("verification")
          .setDescription("What source or context was confirmed?")
          .setRequired(true)
          .setMaxLength(1000)
      )
      .addStringOption((option) =>
        option
          .setName("source")
          .setDescription("Optional source URL.")
          .setRequired(false)
          .setMaxLength(500)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("record")
      .setDescription("Chronicler step: preserve the official case record.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("record")
          .setDescription("The preserved facts, context, and open questions.")
          .setRequired(true)
          .setMaxLength(1500)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("interpret")
      .setDescription("Scholar step: add an interpretation or theory.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("interpretation")
          .setDescription("What might this case mean?")
          .setRequired(true)
          .setMaxLength(1500)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("explain")
      .setDescription("Guide step: create a plain-language summary.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("summary")
          .setDescription("A clear explanation for regular members.")
          .setRequired(true)
          .setMaxLength(1000)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("introduce")
      .setDescription("Host step: introduce a case to newcomers.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("intro")
          .setDescription("A warm newcomer-friendly introduction.")
          .setRequired(true)
          .setMaxLength(1000)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("note")
      .setDescription("Add a neutral note without changing the case status.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("note")
          .setDescription("A neutral note, correction, reminder, or related detail.")
          .setRequired(true)
          .setMaxLength(1000)
      )
      .addStringOption((option) =>
        option
          .setName("source")
          .setDescription("Optional source URL.")
          .setRequired(false)
          .setMaxLength(500)
      )
  )

  .addSubcommand((subcommand) =>
    subcommand
      .setName("continue")
      .setDescription("Mark a lore case as continued for future discovery.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("continuation")
          .setDescription("Why this case should continue.")
          .setRequired(true)
      )
  )

.addSubcommand((subcommand) =>
    subcommand
      .setName("close")
      .setDescription("Watcher step: mark a lore case as archived or unresolved.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
      .addStringOption((option) =>
        option
          .setName("status")
          .setDescription("The final case status.")
          .setRequired(true)
          .addChoices(
            { name: "Archived", value: "ARCHIVED" },
            { name: "Unresolved", value: "UNRESOLVED" },
            { name: "Merged", value: "MERGED" },
            { name: "Dismissed", value: "DISMISSED" }
          )
      )
      .addStringOption((option) =>
        option
          .setName("resolution")
          .setDescription("Why is the case being closed?")
          .setRequired(true)
          .setMaxLength(1000)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("case")
      .setDescription("View a lore case by case number.")
      .addIntegerOption((option) =>
        option
          .setName("number")
          .setDescription("The lore case number.")
          .setRequired(true)
          .setMinValue(1)
      )
  )
  .addSubcommand((subcommand) =>
    subcommand
      .setName("list")
      .setDescription("List recent lore cases.")
      .addStringOption((option) =>
        option
          .setName("status")
          .setDescription("Optional status filter.")
          .setRequired(false)
          .addChoices(
            { name: "Unverified", value: "UNVERIFIED" },
            { name: "Verified", value: "VERIFIED" },
            { name: "Recorded", value: "RECORDED" },
            { name: "Under Interpretation", value: "UNDER_INTERPRETATION" },
            { name: "Explained", value: "EXPLAINED" },
            { name: "Introduced", value: "INTRODUCED" },
            { name: "Archived", value: "ARCHIVED" },
            { name: "Unresolved", value: "UNRESOLVED" },
            { name: "Continued", value: "CONTINUED" },
            { name: "Merged", value: "MERGED" },
            { name: "Dismissed", value: "DISMISSED" }
          )
      )
  );

async function requireCanonicalLoreCaseThread(
  interaction: ChatInputCommandInteraction,
  caseNumber: number
): Promise<boolean> {
  if (!interaction.guild) {
    return false;
  }

  const threadId = await getLoreCaseThreadId(
    interaction.guild.id,
    caseNumber
  );

  if (!threadId) {
    await interaction.reply({
      content:
        `Lore Case #${caseNumber} does not have an official Discord thread configured.\n\n` +
        `Please contact a server administrator before advancing this case.`,
      flags: MessageFlags.Ephemeral,
    });

    return false;
  }

  if (interaction.channelId !== threadId) {
    await interaction.reply({
      content:
        `Lore Case #${caseNumber} can only be advanced inside its official case thread.\n\n` +
        `Official thread: <#${threadId}>`,
      flags: MessageFlags.Ephemeral,
    });

    return false;
  }

  return true;
}

export async function execute(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    await interaction.reply({
      content: "This command can only be used inside a server.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const subcommand = interaction.options.getSubcommand();

if (subcommand === "discover") {
  if (
    !(await requireLorePermission(
      interaction,
      ["seeker"],
      "🔥 Only Seekers may submit raw lore discoveries."
    ))
  ) {
    return;
  }

  await handleDiscover(interaction);
  return;
}

if (subcommand === "verify" || subcommand === "verification") {
  if (
    !(await requireLorePermission(
      interaction,
      ["wayfarer"],
      "🔥 Only Wayfarers may verify lore discoveries."
    ))
  ) {
    return;
  }

  await handleStageEntry(interaction, {
    contentOptionName: "verification",
    entryType: "VERIFICATION",
    nextStatus: "VERIFIED",
    successVerb: "verified",
    roleName: "Wayfarer",
  });

  return;
}
  if (subcommand === "record") {
if (
  !(await requireLorePermission(
    interaction,
    ["chronicler"],
    "🔥 Only Chroniclers may record lore discoveries."
  ))
) {
  return;
}

    await handleStageEntry(interaction, {
      contentOptionName: "record",
      entryType: "RECORD",
      nextStatus: "RECORDED",
      successVerb: "recorded",
      roleName: "Chronicler",
    });
    return;
  }

  if (subcommand === "interpret") {
if (
  !(await requireLorePermission(
    interaction,
    ["scholar"],
    "🔥 Only Scholars may interpret lore discoveries."
  ))
) {
  return;
}

    await handleStageEntry(interaction, {
      contentOptionName: "interpretation",
      entryType: "INTERPRETATION",
      nextStatus: "UNDER_INTERPRETATION",
      successVerb: "placed under interpretation",
      roleName: "Scholar",
    });
    return;
  }

  if (subcommand === "explain") {
if (
  !(await requireLorePermission(
    interaction,
    ["steward", "bard"],
    "🔥 Only Stewards or Bards may explain lore discoveries."
  ))
) {
  return;
}

    await handleStageEntry(interaction, {
      contentOptionName: "summary",
      entryType: "EXPLANATION",
      nextStatus: "EXPLAINED",
      successVerb: "explained",
      roleName: "Guide",
    });
    return;
  }

  if (subcommand === "introduce") {
if (
  !(await requireLorePermission(
    interaction,
    ["hearthkeeper"],
    "🔥 Only Hearthkeepers may introduce lore discoveries to the community."
  ))
) {
  return;
}

    await handleStageEntry(interaction, {
      contentOptionName: "intro",
      entryType: "INTRODUCTION",
      nextStatus: "INTRODUCED",
      successVerb: "introduced",
      roleName: "Host",
    });
    return;
  }


if (subcommand === "note") {
  if (
    !(await requireLorePermission(
      interaction,
      ["wanderer", "seeker", "chronicler"],
      "🔥 Only Wanderers, Seekers, or Chroniclers may add lore notes."
    ))
  ) {
    return;
  }

  await handleNote(interaction);
  return;
}

if (subcommand === "continue") {
  if (
    !(await requireLorePermission(
      interaction,
      ["watcher"],
      "🔥 Only the Watcher may continue lore cases."
    ))
  ) {
    return;
  }

  await handleContinue(interaction);
  return;
}  

if (subcommand === "close") {
if (
  !(await requireLorePermission(
    interaction,
    ["watcher"],
    "🔥 Only the Watcher may close lore cases."
  ))
) {
  return;
}

    await handleClose(interaction);
    return;
  }

  if (subcommand === "case") {
    await handleCase(interaction);
    return;
  }

  if (subcommand === "list") {
    await handleList(interaction);
    return;
  }

await interaction.reply({
  content: `Unknown lore command: \`${subcommand}\``,
  flags: MessageFlags.Ephemeral,
});
}

async function handleDiscover(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const member = getGuildMember(interaction);

  if (!member) {
    await interaction.reply({
      content: "Unable to confirm your server permissions.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const isAdministrator = member.permissions.has(
    PermissionFlagsBits.Administrator
  );

  if (!isAdministrator) {
    const config = await getGuildLoreConfig(interaction.guild.id);

    if (!config?.discovery_thread_id) {
      await interaction.reply({
        content:
          "The Seeker's Discovery Desk has not been configured yet. Please contact a server administrator.",
        flags: MessageFlags.Ephemeral,
      });

      return;
    }

    if (interaction.channelId !== config.discovery_thread_id) {
      await interaction.reply({
        content:
          `New Lore Cases must be reported from the Seeker's Discovery Desk.\n\n` +
          `Discovery Desk: <#${config.discovery_thread_id}>`,
        flags: MessageFlags.Ephemeral,
      });

      return;
    }
  }

  const title = interaction.options.getString("title", true).trim();
  const discovery = interaction.options.getString("discovery", true).trim();
  const summary = interaction.options.getString("summary")?.trim();
  const source = interaction.options.getString("source")?.trim();

  if (title.length === 0 || discovery.length === 0) {
    await interaction.reply({
      content: "🔥 A lore case needs both a title and a discovery.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const loreCase = await createLoreCase({
    guildId: interaction.guild.id,
    title,
    discovery,
    shortSummary: summary,
    sourceUrl: source,
    discordChannelId: interaction.channel?.id,
    createdByDiscordId: interaction.user.id,
  });

  await interaction.reply(
    `📜 **Lore Case #${loreCase.caseNumber}: ${loreCase.title}**\n\n` +
      `Status: \`${loreCase.status}\`\n\n` +
      `A raw discovery has been preserved for verification.\n\n` +
      `The flame remembers.`
  );

const threadId = await postLoreCaseUpdate({
  client: interaction.client,
  guildId: interaction.guild.id,
  caseId: loreCase.caseNumber,
  title: loreCase.title,
  status: loreCase.status,
  stage: "Discovery",
  summary: summary ?? discovery,
  actorLabel: interaction.user.tag,
});

if (threadId) {
  try {
    const saved = await setLoreCaseThreadId(
      interaction.guild.id,
      loreCase.caseNumber,
      threadId
    );

    if (!saved) {
      console.warn(
        `Forum thread ${threadId} was created, but Lore Case #${loreCase.caseNumber} was not updated.`
      );
    }
  } catch (error) {
    console.error(
      `Failed to save forum thread for Lore Case #${loreCase.caseNumber}:`,
      error
    );
  }
}
}

async function handleNote(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const caseNumber = interaction.options.getInteger("number", true);
  const note = interaction.options.getString("note", true).trim();
  const source = interaction.options.getString("source")?.trim();

  if (note.length === 0) {
    await interaction.reply({
      content: "🔥 This note cannot be empty.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const loreCase = await getLoreCaseByNumber(interaction.guild.id, caseNumber);

  if (!loreCase) {
    await interaction.reply({
      content: `No lore case found for #${caseNumber}.`,
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  if (isFinalLoreCaseStatus(loreCase.status)) {
    await interaction.reply({
      content:
        `Lore Case #${caseNumber} is already marked as \`${loreCase.status}\` and cannot receive new relay entries.`,
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const inCanonicalThread = await requireCanonicalLoreCaseThread(
    interaction,
    caseNumber
  );

  if (!inCanonicalThread) {
    return;
  }

  await addLoreCaseEntry({
    loreCaseId: loreCase.id,
    guildId: interaction.guild.id,
    entryType: "NOTE",
    content: note,
    sourceUrl: source,
    discordChannelId: interaction.channel?.id,
    createdByDiscordId: interaction.user.id,
  });

  await interaction.reply(
    `📝 **Lore Case #${loreCase.caseNumber}: ${loreCase.title}**\n\n` +
      `A neutral note has been added.\n\n` +
      `Status remains: \`${loreCase.status}\`\n\n` +
      `The flame remembers.`
  );

  await postLoreCaseThreadUpdate({
    client: interaction.client,
    guildId: interaction.guild.id,
    caseId: loreCase.caseNumber,
    title: loreCase.title,
    status: loreCase.status,
    stage: "Note Added",
    summary: note,
    actorLabel: interaction.user.tag,
  });
}

type StageEntryOptions = {
  contentOptionName: string;
  entryType: LoreCaseEntryType;
  nextStatus: LoreCaseStatus;
  successVerb: string;
  roleName: string;
};

async function handleStageEntry(
  interaction: ChatInputCommandInteraction,
  options: StageEntryOptions
) {
  if (!interaction.guild) {
    return;
  }

const caseNumber =
  interaction.options.getInteger("number") ??
  interaction.options.getInteger("case_id");

if (!caseNumber) {
  await interaction.reply({
    content: "🔥 A Lore Case number is required.",
    flags: MessageFlags.Ephemeral,
  });

  return;
}

  const content = interaction.options
    .getString(options.contentOptionName, true)
    .trim();

  const source = interaction.options.getString("source")?.trim();

  if (content.length === 0) {
    await interaction.reply({
      content: "🔥 This lore entry cannot be empty.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const loreCase = await getLoreCaseByNumber(
    interaction.guild.id,
    caseNumber
  );

  if (!loreCase) {
    await interaction.reply({
      content: `No lore case found for #${caseNumber}.`,
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  if (isFinalLoreCaseStatus(loreCase.status)) {
    await interaction.reply({
      content:
        `Lore Case #${caseNumber} is already marked as \`${loreCase.status}\` and cannot receive new notes.`,
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const inCanonicalThread = await requireCanonicalLoreCaseThread(
    interaction,
    caseNumber
  );

  if (!inCanonicalThread) {
    return;
  }


  await addLoreCaseEntry({
    loreCaseId: loreCase.id,
    guildId: interaction.guild.id,
    entryType: options.entryType,
    content,
    sourceUrl: source,
    discordChannelId: interaction.channel?.id,
    createdByDiscordId: interaction.user.id,
  });

  const updatedCase = await updateLoreCaseStatus({
    loreCaseId: loreCase.id,
    guildId: interaction.guild.id,
    status: options.nextStatus,
  });

  await interaction.reply(
    `📜 **Lore Case #${loreCase.caseNumber}: ${loreCase.title}**\n\n` +
      `${options.roleName} contribution added.\n` +
      `Case ${options.successVerb}.\n\n` +
      `Status: \`${updatedCase?.status ?? options.nextStatus}\`\n\n` +
      `The flame remembers.`
  );

 const stageLabel =
    options.successVerb.charAt(0).toUpperCase() +
    options.successVerb.slice(1);

  await postLoreCaseThreadUpdate({
    client: interaction.client,
    guildId: interaction.guild.id,
    caseId: loreCase.caseNumber,
    title: loreCase.title,
    status: updatedCase?.status ?? options.nextStatus,
    stage: `${options.roleName} — ${stageLabel}`,
    summary: content,
    actorLabel: interaction.user.tag,
  });
}

async function handleClose(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const caseNumber = interaction.options.getInteger("number", true);
  const rawStatus = interaction.options.getString("status", true).trim();
  const resolution = interaction.options.getString("resolution", true).trim();

  if (!isLoreCaseStatus(rawStatus)) {
    await interaction.reply({
      content: "Invalid lore case status.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const finalStatus = rawStatus;

if (
  !["ARCHIVED", "UNRESOLVED", "MERGED", "DISMISSED"].includes(finalStatus)
) {
  await interaction.reply({
    content:
      "Lore cases can only be closed as ARCHIVED, UNRESOLVED, MERGED, or DISMISSED.",
    flags: MessageFlags.Ephemeral,
  });

  return;
}

  if (resolution.length === 0) {
    await interaction.reply({
      content: "🔥 Please include a resolution note.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const loreCase = await getLoreCaseByNumber(interaction.guild.id, caseNumber);

  if (!loreCase) {
    await interaction.reply({
      content: `No lore case found for #${caseNumber}.`,
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const inCanonicalThread = await requireCanonicalLoreCaseThread(
    interaction,
    caseNumber
  );

  if (!inCanonicalThread) {
    return;
  }

  await addLoreCaseEntry({
    loreCaseId: loreCase.id,
    guildId: interaction.guild.id,
    entryType: "RESOLUTION",
    content: resolution,
    discordChannelId: interaction.channel?.id,
    createdByDiscordId: interaction.user.id,
  });

  const updatedCase = await updateLoreCaseStatus({
    loreCaseId: loreCase.id,
    guildId: interaction.guild.id,
    status: finalStatus,
    closedByDiscordId: interaction.user.id,
  });

  await interaction.reply(
    `📜 **Lore Case #${loreCase.caseNumber}: ${loreCase.title}**\n\n` +
      `Watcher resolution added.\n` +
      `Final Status: \`${updatedCase?.status ?? finalStatus}\`\n\n` +
      `The flame remembers.`
  );

  const resolutionPosted = await postLoreCaseThreadUpdate({
    client: interaction.client,
    guildId: interaction.guild.id,
    caseId: loreCase.caseNumber,
    title: loreCase.title,
    status: updatedCase?.status ?? finalStatus,
    stage: "Watcher Resolution",
    summary: resolution,
    actorLabel: interaction.user.tag,
  });

  if (resolutionPosted) {
    const sealed = await sealLoreCaseThread({
      client: interaction.client,
      guildId: interaction.guild.id,
      caseId: loreCase.caseNumber,
    });

    if (!sealed) {
      console.warn(
        `Lore Case #${loreCase.caseNumber} closed successfully, but its forum thread was not sealed.`
      );
    }
  }
}

async function handleContinue(interaction: ChatInputCommandInteraction) {
  await handleStageEntry(interaction, {
    contentOptionName: "continuation",
    entryType: "RESOLUTION",
    nextStatus: "CONTINUED",
    successVerb: "continued",
    roleName: "Watcher",
  });
}


async function handleCase(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const caseNumber = interaction.options.getInteger("number", true);

  const loreCase = await getLoreCaseByNumber(interaction.guild.id, caseNumber);

  if (!loreCase) {
    await interaction.reply({
      content: `No lore case found for #${caseNumber}.`,
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const entries = await getLoreCaseEntries(interaction.guild.id, loreCase.id);

  const entryPreview = entries
    .slice(-8)
    .map(
      (entry) =>
        `• \`${entry.entryType}\` — ${entry.content.slice(0, 180)}${
          entry.content.length > 180 ? "..." : ""
        }`
    )
    .join("\n");

  await interaction.reply(
    `📜 **Lore Case #${loreCase.caseNumber}: ${loreCase.title}**\n\n` +
      `Status: \`${loreCase.status}\`\n` +
      `Summary: ${loreCase.shortSummary ?? "No summary yet."}\n\n` +
      `Recent Entries:\n${entryPreview || "No entries yet."}`
  );
}

async function handleList(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild) {
    return;
  }

  const rawStatus = interaction.options.getString("status")?.trim();

  if (rawStatus && !isLoreCaseStatus(rawStatus)) {
    await interaction.reply({
      content: "Invalid lore case status.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const status =
    rawStatus && isLoreCaseStatus(rawStatus) ? rawStatus : undefined;

  const cases = await listLoreCases(interaction.guild.id, status, 10);

  if (cases.length === 0) {
    await interaction.reply({
      content: rawStatus
        ? `No lore cases found with status \`${rawStatus}\`.`
        : "No lore cases found yet.",
      flags: MessageFlags.Ephemeral,
    });

    return;
  }

  const caseList = cases
    .map(
      (loreCase) =>
        `• **#${loreCase.caseNumber}: ${loreCase.title}** — \`${loreCase.status}\``
    )
    .join("\n");

  await interaction.reply(`📚 **Recent Lore Cases**\n\n${caseList}`);
}
