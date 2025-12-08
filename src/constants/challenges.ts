// Challenge templates

export const CHALLENGE_TEMPLATES = [
  {
    title: '10K Steps Daily Challenge',
    description: 'Walk 10,000 steps every day for a week',
    type: 'weekly',
    category: 'cardio',
    difficulty: 'easy',
    goal: {
      metric: 'steps',
      target: 70000,
      unit: 'steps',
    },
    points: 50,
    imageUrl: '/images/challenges/walking.svg',
  },
  {
    title: '30-Day Yoga Journey',
    description: 'Practice yoga for 20 minutes daily',
    type: 'monthly',
    category: 'flexibility',
    difficulty: 'medium',
    goal: {
      metric: 'minutes',
      target: 600,
      unit: 'minutes',
    },
    points: 200,
    imageUrl: '/images/challenges/yoga.svg',
  },
  {
    title: 'Marathon Prep Week',
    description: 'Run 50km total distance this week',
    type: 'weekly',
    category: 'cardio',
    difficulty: 'hard',
    goal: {
      metric: 'distance',
      target: 50,
      unit: 'km',
    },
    points: 100,
    imageUrl: '/images/challenges/running.svg',
  },
  {
    title: 'Strength Builder',
    description: 'Complete 5 strength workouts this week',
    type: 'weekly',
    category: 'strength',
    difficulty: 'medium',
    goal: {
      metric: 'reps',
      target: 5,
      unit: 'workouts',
    },
    points: 75,
    imageUrl: '/images/challenges/strength.svg',
  },
  {
    title: 'Mindfulness Week',
    description: 'Meditate for 10 minutes daily',
    type: 'weekly',
    category: 'wellness',
    difficulty: 'easy',
    goal: {
      metric: 'minutes',
      target: 70,
      unit: 'minutes',
    },
    points: 40,
    imageUrl: '/images/challenges/meditation.svg',
  },
];

// Challenge categories with icons
export const CHALLENGE_CATEGORIES = {
  cardio: {
    label: 'Cardio',
    icon: '🏃',
    color: '#ef4444',
  },
  strength: {
    label: 'Strength',
    icon: '💪',
    color: '#f59e0b',
  },
  flexibility: {
    label: 'Flexibility',
    icon: '🧘',
    color: '#8b5cf6',
  },
  wellness: {
    label: 'Wellness',
    icon: '🧠',
    color: '#10b981',
  },
};

// Challenge difficulties
export const CHALLENGE_DIFFICULTIES = {
  easy: {
    label: 'Easy',
    color: '#10b981',
  },
  medium: {
    label: 'Medium',
    color: '#f59e0b',
  },
  hard: {
    label: 'Hard',
    color: '#ef4444',
  },
};

