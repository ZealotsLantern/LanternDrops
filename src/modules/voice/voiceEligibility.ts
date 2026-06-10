import {
  GuildMember,
  VoiceBasedChannel,
  VoiceState,
} from "discord.js";

export function isHumanVoiceMember(member: GuildMember): boolean {
  return !member.user.bot;
}

export function isActiveVoiceState(state: VoiceState): boolean {
  return (
    !state.selfDeaf &&
    !state.serverDeaf &&
    !state.selfMute &&
    !state.serverMute
  );
}

export function countEligibleHumans(channel: VoiceBasedChannel): number {
  return channel.members.filter((member) => {
    if (!isHumanVoiceMember(member)) return false;

    const voiceState = member.voice;
    if (!isActiveVoiceState(voiceState)) return false;

    return true;
  }).size;
}

export function isEligibleForVoiceXP(member: GuildMember): boolean {
  const channel = member.voice.channel;

  if (!channel) return false;
  if (!isHumanVoiceMember(member)) return false;
  if (!isActiveVoiceState(member.voice)) return false;

  return countEligibleHumans(channel) >= 2;
}
