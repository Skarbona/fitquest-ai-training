// User related types and interfaces

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  level: number;
  points: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  bio?: string;
  location?: string;
  stats: UserStats;
  achievements: Achievement[];
  preferences: UserPreferences;
}

export interface UserStats {
  totalWorkouts: number;
  totalDistance: number; // in km
  totalDuration: number; // in minutes
  currentStreak: number;
  longestStreak: number;
  challengesCompleted: number;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  notifications: boolean;
  language: 'en' | 'pl';
  privacyLevel: 'public' | 'friends' | 'private';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: Date;
  points: number;
}

// Auth related types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

