// Activity tracking types

export type ActivityType = 'workout' | 'steps' | 'wellness' | 'custom';
export type WorkoutType = 'running' | 'cycling' | 'swimming' | 'gym' | 'yoga' | 'other';
export type WellnessType = 'meditation' | 'sleep' | 'water' | 'stretching';

export interface Activity {
  id: string;
  userId: string;
  type: ActivityType;
  date: Date;
  metrics: ActivityMetrics;
  challengeId?: string;
  notes?: string;
  createdAt: Date;
}

export interface ActivityMetrics {
  duration?: number; // minutes
  distance?: number; // km
  calories?: number;
  steps?: number;
  intensity?: number; // 1-10
  heartRate?: number;
}

export interface WorkoutActivity extends Activity {
  workoutType: WorkoutType;
  exercises?: Exercise[];
}

export interface Exercise {
  name: string;
  sets?: number;
  reps?: number;
  weight?: number;
}

export interface WellnessActivity extends Activity {
  wellnessType: WellnessType;
  quality?: number; // 1-10
}

export interface ActivityFormData {
  type: ActivityType;
  date: string;
  duration?: number;
  distance?: number;
  calories?: number;
  notes?: string;
  challengeId?: string;
}

