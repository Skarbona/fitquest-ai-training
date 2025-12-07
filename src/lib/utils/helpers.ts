// Miscellaneous helper functions

import type { Challenge } from '@/types/challenge';

// Sleep utility for delays
export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Generate random ID (simple version - not cryptographically secure)
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

// Debounce function
export function debounce<T extends (...args: any[]) => any>(func: T, wait: number): T {
  let timeout: NodeJS.Timeout;
  return ((...args: any[]) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T;
}

// Get challenge status color
export function getChallengeStatusColor(status: string): string {
  const colors = {
    active: 'green',
    upcoming: 'blue',
    completed: 'gray',
    expired: 'red',
  };
  return colors[status as keyof typeof colors] || 'gray';
}

// Calculate challenge progress percentage
export function calculateChallengeProgress(current: number, target: number): number {
  return Math.min(Math.round((current / target) * 100), 100);
}

// Sort challenges by date
export function sortChallenges(challenges: Challenge[], order: 'asc' | 'desc' = 'desc') {
  return [...challenges].sort((a, b) => {
    const dateA = new Date(a.startDate).getTime();
    const dateB = new Date(b.startDate).getTime();
    return order === 'asc' ? dateA - dateB : dateB - dateA;
  });
}

// Filter challenges by status
export function filterChallengesByStatus(challenges: Challenge[], status: string) {
  return challenges.filter((challenge) => challenge.status === status);
}

// Check if challenge is active
export function isChallengeActive(challenge: Challenge): boolean {
  const now = new Date();
  return now >= new Date(challenge.startDate) && now <= new Date(challenge.endDate);
}

// Group array by key
export function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((result, item) => {
    const groupKey = String(item[key]);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {} as Record<string, T[]>);
}

// Get unique values from array
export function unique<T>(array: T[]): T[] {
  return Array.from(new Set(array));
}

