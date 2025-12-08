// Calculate streak days from activity history
export function calculateStreak(activityDates: Date[]): {
  currentStreak: number;
  longestStreak: number;
} {
  if (activityDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0 };
  }

  // Sort dates in descending order
  const sortedDates = activityDates
    .map((d) => new Date(d).setHours(0, 0, 0, 0))
    .sort((a, b) => b - a);

  // Filter activities to same day only
  const uniqueDates = Array.from(new Set(sortedDates));

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 1;

  const today = new Date().setHours(0, 0, 0, 0);
  const yesterday = today - 24 * 60 * 60 * 1000;

  // Check current streak (must include today or yesterday)
  if (uniqueDates[0] === today || uniqueDates[0] === yesterday) {
    currentStreak = 1;

    for (let i = 1; i < uniqueDates.length; i++) {
      const diff = uniqueDates[i - 1] - uniqueDates[i];
      const daysDiff = diff / (24 * 60 * 60 * 1000);

      if (daysDiff === 1) {
        currentStreak++;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  for (let i = 1; i < uniqueDates.length; i++) {
    const diff = uniqueDates[i - 1] - uniqueDates[i];
    const daysDiff = diff / (24 * 60 * 60 * 1000);

    if (daysDiff === 1) {
      tempStreak++;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 1;
    }
  }

  longestStreak = Math.max(longestStreak, currentStreak, 1);

  return { currentStreak, longestStreak };
}

// Calculate total distance from activities
export function calculateTotalDistance(activities: any[]): number {
  return activities.reduce((total, activity) => {
    return total + (activity.metrics?.distance || 0);
  }, 0);
}

// Calculate total duration from activities
export function calculateTotalDuration(activities: any[]): number {
  return activities.reduce((total, activity) => {
    return total + (activity.metrics?.duration || 0);
  }, 0);
}

