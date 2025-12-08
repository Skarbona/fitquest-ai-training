import { describe, it, expect } from '@jest/globals';
import { calculateActivityPoints } from '../points';

describe('calculateActivityPoints', () => {
  it('should calculate points for workout activity', () => {
    const points = calculateActivityPoints(30, 5);
    expect(points).toBeGreaterThan(0);
  });

  it('should return higher points for longer duration', () => {
    const points1 = calculateActivityPoints(30);
    const points2 = calculateActivityPoints(60);
    
    expect(points2).toBeGreaterThan(points1);
  });

  it('should handle missing optional fields', () => {
    const points = calculateActivityPoints(30);
    expect(points).toBeGreaterThan(0);
  });

  it('should add bonus for distance', () => {
    const pointsWithoutDistance = calculateActivityPoints(30);
    const pointsWithDistance = calculateActivityPoints(30, 10);
    
    expect(pointsWithDistance).toBeGreaterThan(pointsWithoutDistance);
  });

  it('should apply intensity multiplier', () => {
    const pointsNormal = calculateActivityPoints(30, 5);
    const pointsIntense = calculateActivityPoints(30, 5, 8);
    
    expect(pointsIntense).toBeGreaterThan(pointsNormal);
  });

  it('should return minimum 5 points', () => {
    const points = calculateActivityPoints(1);
    expect(points).toBeGreaterThanOrEqual(5);
  });
});
