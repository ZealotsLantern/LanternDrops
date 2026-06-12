"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const profileData_1 = require("../../modules/profile/profileData");
const profileViewModel_1 = require("../../modules/profile/profileViewModel");
const profileRenderer_1 = require("../../modules/profile/profileRenderer");
const sharePrompt_1 = require("../../modules/sharing/sharePrompt");
const channels_1 = require("../../config/channels");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("profile")
    .setDescription("View your community profile.");
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply("This command can only be used in a server.");
        return;
    }
    const profileData = await (0, profileData_1.getProfileData)(interaction.guild.id, interaction.user.id);
    if (!profileData) {
        await interaction.reply({
            content: "You do not have a profile yet. Send a message first to begin earning XP.",
            ephemeral: true,
        });
        return;
    }
    const viewModel = (0, profileViewModel_1.buildProfileViewModel)(profileData, interaction.user.username);
    const embed = (0, profileRenderer_1.renderProfile)(viewModel);
    await interaction.reply((0, sharePrompt_1.createSharePrompt)("profile", interaction.user.id, embed, channels_1.CHANNELS.progression));
}
