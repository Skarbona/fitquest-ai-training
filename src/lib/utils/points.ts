// Point calculation utilities
import { LEVEL_THRESHOLDS } from '@/constants/achievements';

// Calculate points for activity
export function calculateActivityPoints(
  duration?: number,
  distance?: number,
  intensity?: number
): number {
  let points = 0;

  // Base points for duration (1 point per 5 minutes)
  if (duration) {
    points += Math.floor(duration / 5);
  }

  // Bonus points for distance (2 points per km)
  if (distance) {
    points += Math.floor(distance * 2);
  }

  // Multiplier for intensity
  if (intensity) {
    points = Math.floor(points * (1 + intensity / 10));
  }

  return Math.max(points, 5); // Minimum 5 points
}

// Calculate user level from points
export function calculateLevel(points: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (points >= LEVEL_THRESHOLDS[i].minPoints) {
      return LEVEL_THRESHOLDS[i].level;
    }
  }
  return 1;
}

// Get level info
export function getLevelInfo(points: number) {
  const level = calculateLevel(points);
  const threshold = LEVEL_THRESHOLDS.find((t) => t.level === level);
  const nextThreshold = LEVEL_THRESHOLDS.find((t) => t.level === level + 1);

  const pointsInLevel = threshold ? points - threshold.minPoints : 0;
  const pointsForNextLevel = nextThreshold ? nextThreshold.minPoints - points : 0;
  const progressPercent = nextThreshold
    ? ((points - threshold!.minPoints) / (nextThreshold.minPoints - threshold!.minPoints)) * 100
    : 100;

  return {
    level,
    title: threshold?.title || 'Beginner',
    currentPoints: points,
    pointsInLevel,
    pointsForNextLevel,
    progressPercent: Math.min(progressPercent, 100),
    nextLevelTitle: nextThreshold?.title,
  };
}

// Calculate challenge points (simple formula - could be more complex)
export function calculateChallengePoints(difficulty: string, completed: boolean): number {
  if (!completed) return 0;

  const basePoints = {
    easy: 25,
    medium: 50,
    hard: 100,
  };

  return basePoints[difficulty as keyof typeof basePoints] || 25;
}

