import {
  ChatInputCommandInteraction,
  MessageFlags,
  SlashCommandBuilder,
} from "discord.js";

import {
  createLoreCase,
  getLoreCaseByNumber,
  getLoreCaseEntries,
  listLoreCases,
} from "../../modules/lore/loreCaseService";

import { isLoreCaseStatus } from "../../modules/lore/loreCaseTypes";

export const data = new SlashCommandBuilder()
  .setName("lore")
  .setDescription("Discover, view, and follow Lantern lore cases.")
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
    await handleDiscover(interaction);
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
    content: "Unknown lore command.",
    flags: MessageFlags.Ephemeral,
  });
}

async function handleDiscover(interaction: ChatInputCommandInteraction) {
  if (!interaction.guild || !interaction.channel) {
    return;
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
    discordChannelId: interaction.channel.id,
    createdByDiscordId: interaction.user.id,
  });

  await interaction.reply(
    `📜 **Lore Case #${loreCase.caseNumber}: ${loreCase.title}**\n\n` +
      `Status: \`${loreCase.status}\`\n\n` +
      `A raw discovery has been preserved for verification.\n\n` +
      `The flame remembers.`
  );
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
    .slice(-5)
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

const status = rawStatus && isLoreCaseStatus(rawStatus)
  ? rawStatus
  : undefined;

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
