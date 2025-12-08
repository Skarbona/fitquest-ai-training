// Leaderboard and ranking types

export type LeaderboardType = 'global' | 'friends' | 'challenge';
export type TimeFrame = 'weekly' | 'monthly' | 'all-time';

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  userAvatar?: string;
  points: number;
  level: number;
  stats?: LeaderboardStats;
}

export interface LeaderboardStats {
  workouts?: number;
  distance?: number;
  duration?: number;
}

export interface Leaderboard {
  type: LeaderboardType;
  timeFrame: TimeFrame;
  entries: LeaderboardEntry[];
  userRank?: number;
  lastUpdated: Date;
}

export interface LeaderboardFilters {
  type: LeaderboardType;
  timeFrame: TimeFrame;
  challengeId?: string;
}

