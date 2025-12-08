// Achievement definitions

export interface AchievementDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  criteria: {
    type: 'workouts' | 'distance' | 'streak' | 'challenges' | 'points';
    target: number;
  };
}

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-workout',
    title: 'First Workout',
    description: 'Complete your first workout',
    icon: '/images/badges/first-workout.svg',
    points: 10,
    criteria: {
      type: 'workouts',
      target: 1,
    },
  },
  {
    id: 'week-warrior',
    title: 'Week Warrior',
    description: 'Maintain a 7-day workout streak',
    icon: '/images/badges/week-warrior.svg',
    points: 50,
    criteria: {
      type: 'streak',
      target: 7,
    },
  },
  {
    id: 'marathon-master',
    title: 'Marathon Master',
    description: 'Run a total of 100km',
    icon: '/images/badges/marathon-master.png',
    points: 200,
    criteria: {
      type: 'distance',
      target: 100,
    },
  },
  {
    id: 'challenge-champion',
    title: 'Challenge Champion',
    description: 'Complete 50 challenges',
    icon: '/images/badges/challenge-champion.png',
    points: 500,
    criteria: {
      type: 'challenges',
      target: 50,
    },
  },
  {
    id: 'dedicated-athlete',
    title: 'Dedicated Athlete',
    description: 'Complete 100 workouts',
    icon: '/images/badges/dedicated-athlete.png',
    points: 300,
    criteria: {
      type: 'workouts',
      target: 100,
    },
  },
  {
    id: 'endurance-expert',
    title: 'Endurance Expert',
    description: 'Maintain a 30-day streak',
    icon: '/images/badges/endurance-expert.png',
    points: 1000,
    criteria: {
      type: 'streak',
      target: 30,
    },
  },
];

// Level thresholds
export const LEVEL_THRESHOLDS = [
  { level: 1, minPoints: 0, maxPoints: 499, title: 'Beginner' },
  { level: 2, minPoints: 500, maxPoints: 999, title: 'Novice' },
  { level: 3, minPoints: 1000, maxPoints: 1999, title: 'Intermediate' },
  { level: 4, minPoints: 2000, maxPoints: 3999, title: 'Advanced' },
  { level: 5, minPoints: 4000, maxPoints: 7999, title: 'Expert' },
  { level: 6, minPoints: 8000, maxPoints: 15999, title: 'Master' },
  { level: 7, minPoints: 16000, maxPoints: 31999, title: 'Champion' },
  { level: 8, minPoints: 32000, maxPoints: 63999, title: 'Legend' },
  { level: 9, minPoints: 64000, maxPoints: 127999, title: 'Elite' },
  { level: 10, minPoints: 128000, maxPoints: Infinity, title: 'Grandmaster' },
];

