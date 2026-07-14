import { EmbedBuilder, User } from "discord.js";
import { ProfileView } from "../../modules/identity/profileBuilder";

export function buildIdentityProfileEmbed(
  user: User,
  profile: ProfileView
): EmbedBuilder {
  const titleLine = profile.title
    ? `**${profile.title}**`
    : "_No title equipped yet._";

  const journeyLine = profile.currentJourney
    ? profile.currentJourney
    : "_No current journey shared yet._";

  const noteLine = profile.campfireNote
    ? profile.campfireNote
    : "_No campfire note shared yet._";

  const tagsLine =
   profile.companionTags.length > 0
    ? profile.companionTags.join("\n")
    : "_No companion tags shared yet._";

  return new EmbedBuilder()
    .setTitle(`${user.username}`)
    .setThumbnail(user.displayAvatarURL())
    .setDescription(titleLine)
    .addFields(
      {
        name: "Current Journey",
        value: journeyLine,
      },
      {
        name: "Campfire Note",
        value: noteLine,
      },
      {
       name: "Companion Tags",
        value: tagsLine,
      },
 )
    .setFooter({
      text: "The flame remembers.",
    });
}
