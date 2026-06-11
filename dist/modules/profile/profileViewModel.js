"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildProfileViewModel = buildProfileViewModel;
function buildProfileViewModel(profileData, username) {
    const recentAchievements = profileData.recentAchievements.map((achievement) => ({
        icon: getAchievementIcon(achievement.category),
        name: achievement.name,
        rarity: achievement.rarity,
    }));
    return {
        username,
        title: profileData.title,
        level: profileData.user.level,
        xp: profileData.user.xp,
        lumens: profileData.user.lumens,
        reputation: profileData.user.reputation,
        achievementCount: profileData.achievementCount,
        recentAchievements,
    };
}
function getAchievementIcon(category) {
    switch (category) {
        case "Voice":
            return "🎙️";
        case "Quest":
            return "📜";
        case "Level":
            return "⭐";
        case "Community":
            return "🏮";
        default:
            return "🏆";
    }
}
