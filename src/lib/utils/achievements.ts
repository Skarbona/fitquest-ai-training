// Achievement checking utilities
import { ACHIEVEMENTS } from '@/constants/achievements';
import type { UserStats } from '@/types/user';

// Check if user has unlocked achievement
export function checkAchievement(
  achievementId: string,
  stats: UserStats
): { unlocked: boolean; progress: number } {
  const achievement = ACHIEVEMENTS.find((a) => a.id === achievementId);

  if (!achievement) {
    return { unlocked: false, progress: 0 };
  }

  const { type, target } = achievement.criteria;
  let current = 0;

  switch (type) {
    case 'workouts':
      current = stats.totalWorkouts;
      break;
    case 'distance':
      current = stats.totalDistance;
      break;
    case 'streak':
      current = stats.currentStreak;
      break;
    case 'challenges':
      current = stats.challengesCompleted;
      break;
    default:
      current = 0;
  }

  const progress = Math.min((current / target) * 100, 100);
  const unlocked = current >= target;

  return { unlocked, progress };
}

// Get all unlocked achievements for user
export function getUnlockedAchievements(stats: UserStats) {
  return ACHIEVEMENTS.filter((achievement) => {
    const { unlocked } = checkAchievement(achievement.id, stats);
    return unlocked;
  }).map((achievement) => ({
    id: achievement.id,
    title: achievement.title,
    description: achievement.description,
    icon: achievement.icon,
    points: achievement.points,
  }));
}

// Calculate total achievement points
export function calculateAchievementPoints(stats: UserStats): number {
  const unlocked = getUnlockedAchievements(stats);
  return unlocked.reduce((total, achievement) => total + achievement.points, 0);
}

