import { describe, it, expect } from '@jest/globals';
import { checkAchievement } from '../achievements';

describe('checkAchievement', () => {
  it('should unlock first workout achievement', () => {
    const stats = {
      totalWorkouts: 1,
      totalDistance: 5,
      totalDuration: 30,
      currentStreak: 1,
    };

    const result = checkAchievement('first-workout', stats);
    expect(result.unlocked).toBe(true);
    expect(result.progress).toBe(100);
  });

  it('should not unlock week warrior without 7 day streak', () => {
    const stats = {
      totalWorkouts: 5,
      totalDistance: 25,
      totalDuration: 150,
      currentStreak: 5,
    };

    const result = checkAchievement('week-warrior', stats);
    expect(result.unlocked).toBe(false);
    expect(result.progress).toBeLessThan(100);
  });

  it('should unlock week warrior with 7 day streak', () => {
    const stats = {
      totalWorkouts: 7,
      totalDistance: 35,
      totalDuration: 210,
      currentStreak: 7,
    };

    const result = checkAchievement('week-warrior', stats);
    expect(result.unlocked).toBe(true);
    expect(result.progress).toBe(100);
  });

  it('should return progress percentage', () => {
    const stats = {
      totalWorkouts: 5,
      totalDistance: 25,
      totalDuration: 150,
      currentStreak: 3,
    };

    const result = checkAchievement('first-workout', stats);
    expect(result).toHaveProperty('progress');
    expect(result.progress).toBeGreaterThanOrEqual(0);
    expect(result.progress).toBeLessThanOrEqual(100);
  });
});

