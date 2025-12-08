// Application configuration constants

// Pagination
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

// File upload limits
export const MAX_AVATAR_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Activity limits
export const MAX_ACTIVITY_NOTES_LENGTH = 500;
export const MAX_WORKOUT_DURATION = 720; // 12 hours in minutes

// Cache durations (in seconds)
export const CACHE_DURATIONS = {
  LEADERBOARD: 300, // 5 minutes
  CHALLENGES: 600, // 10 minutes
  USER_STATS: 60, // 1 minute
  ACTIVITIES: 30, // 30 seconds
};

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  FULL: 'MMMM dd, yyyy HH:mm',
  SHORT: 'MM/dd/yyyy',
  TIME: 'HH:mm',
};

// Theme colors
export const COLORS = {
  primary: '#0ea5e9',
  secondary: '#8b5cf6',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  gray: '#6b7280',
};

// Local storage keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'fitquest_token',
  REFRESH_TOKEN: 'fitquest_refresh_token',
  USER_DATA: 'fitquest_user',
  THEME: 'fitquest_theme',
  LANGUAGE: 'fitquest_language',
};

