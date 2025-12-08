// Challenge related types

export type ChallengeType = 'daily' | 'weekly' | 'monthly' | 'special';
export type ChallengeCategory = 'cardio' | 'strength' | 'flexibility' | 'wellness';
export type ChallengeDifficulty = 'easy' | 'medium' | 'hard';
export type ChallengeStatus = 'upcoming' | 'active' | 'completed' | 'expired';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  category: ChallengeCategory;
  difficulty: ChallengeDifficulty;
  status: ChallengeStatus;
  goal: ChallengeGoal;
  points: number;
  startDate: Date;
  endDate: Date;
  imageUrl?: string;
  participantsCount: number;
}

export interface ChallengeGoal {
  metric: 'steps' | 'minutes' | 'reps' | 'distance' | 'calories';
  target: number;
  unit: string;
}

export interface UserChallenge {
  challengeId: string;
  userId: string;
  joinedAt: Date;
  progress: number; // percentage 0-100
  completed: boolean;
  completedAt?: Date;
}

export interface ChallengeFilters {
  type?: ChallengeType;
  category?: ChallengeCategory;
  difficulty?: ChallengeDifficulty;
  status?: ChallengeStatus;
}

