"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.data = void 0;
exports.execute = execute;
const discord_js_1 = require("discord.js");
const db_1 = require("../../database/db");
exports.data = new discord_js_1.SlashCommandBuilder()
    .setName("reset-achievement")
    .setDescription("Admin test: reset one of your achievements.")
    .addStringOption((option) => option
    .setName("code")
    .setDescription("Achievement code to reset")
    .setRequired(true))
    .setDefaultMemberPermissions(discord_js_1.PermissionFlagsBits.Administrator);
async function execute(interaction) {
    if (!interaction.guild) {
        await interaction.reply({
            content: "This command can only be used in a server.",
            ephemeral: true,
        });
        return;
    }
    const code = interaction.options.getString("code", true);
    await db_1.db.query(`
    DELETE FROM user_achievements
    WHERE guild_id = $1
      AND discord_id = $2
      AND achievement_code = $3
    `, [interaction.guild.id, interaction.user.id, code]);
    await db_1.db.query(`
    DELETE FROM achievement_progress
    WHERE guild_id = $1
      AND discord_id = $2
      AND achievement_code = $3
    `, [interaction.guild.id, interaction.user.id, code]);
    await interaction.reply({
        content: `♻️ Reset achievement/progress for \`${code}\`.`,
        ephemeral: true,
    });
}
