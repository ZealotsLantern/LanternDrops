"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const channels_1 = require("../../config/channels");
const levelUpRenderer_1 = require("../../modules/profile/levelUpRenderer");
const shareDelivery_1 = require("../../modules/sharing/shareDelivery");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("test-levelup")
    .setDescription("Admin test: send yourself a level-up share prompt.")
    .addIntegerOption((option) => option
    .setName("level")
    .setDescription("Level to display")
    .setRequired(true))
    .addStringOption((option) => option
    .setName("title")
    .setDescription("Title to display")
    .setRequired(false))
    .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.Administrator);
async function execute(interaction) {
    const level = interaction.options.getInteger("level", true);
    const title = interaction.options.getString("title") ?? "Wanderer";
    const embed = (0, levelUpRenderer_1.renderLevelUp)(interaction.user.username, level, title);
    await (0, shareDelivery_1.sendSharePromptDM)(interaction.user, "level", embed, channels_1.CHANNELS.progression);
    await interaction.reply({
        content: `✅ Level-up test sent. Check your DMs.`,
        ephemeral: true,
    });
}
