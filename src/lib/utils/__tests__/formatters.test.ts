import { formatDuration, formatDistance, formatCalories } from '../formatters';

describe('formatters', () => {
  describe('formatDuration', () => {
    it('formats duration in minutes', () => {
      expect(formatDuration(45)).toBe('45min');
    });

    it('formats duration in hours and minutes', () => {
      expect(formatDuration(90)).toBe('1h 30min');
    });

    it('formats duration in hours only', () => {
      expect(formatDuration(120)).toBe('2h 0min');
    });

    it('formats zero duration', () => {
      expect(formatDuration(0)).toBe('0min');
    });
  });

  describe('formatDistance', () => {
    it('formats distance over 1km', () => {
      expect(formatDistance(5.123)).toBe('5.12km');
    });

    it('formats zero distance', () => {
      expect(formatDistance(0)).toBe('0m');
    });

    it('formats distance under 1km in meters', () => {
      expect(formatDistance(0.5)).toBe('500m');
    });
  });

  describe('formatCalories', () => {
    it('formats calories', () => {
      expect(formatCalories(350)).toBe('350 kcal');
    });

    it('rounds decimal calories', () => {
      expect(formatCalories(350.7)).toBe('351 kcal');
    });

    it('formats large calorie numbers', () => {
      expect(formatCalories(1250)).toBe('1250 kcal');
    });
  });
});
