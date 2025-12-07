// API route constants
export const API_ROUTES = {
  // Auth routes
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    ME: '/api/auth/me',
  },
  // NextAuth routes
  NEXTAUTH: {
    SIGNIN: '/api/auth/signin',
    SIGNOUT: '/api/auth/signout',
    SESSION: '/api/auth/session',
  },
  // User routes
  USERS: {
    PROFILE: '/api/users/profile',
    UPDATE: '/api/users/update',
    STATS: '/api/users/stats',
    AVATAR: '/api/users/avatar',
  },
  // Challenge routes
  CHALLENGES: {
    LIST: '/api/challenges',
    DETAIL: (id: string) => `/api/challenges/${id}`,
    JOIN: (id: string) => `/api/challenges/${id}/join`,
    MY_CHALLENGES: '/api/challenges/my',
    LEAVE: (id: string) => `/api/challenges/${id}/leave`,
  },
  // Activity routes
  ACTIVITIES: {
    CREATE: '/api/activities',
    LIST: '/api/activities',
    DETAIL: (id: string) => `/api/activities/${id}`,
    UPDATE: (id: string) => `/api/activities/${id}`,
    DELETE: (id: string) => `/api/activities/${id}`,
    STATS: '/api/activities/stats',
  },
  // Leaderboard routes
  LEADERBOARD: {
    GLOBAL: '/api/leaderboard/global',
    FRIENDS: '/api/leaderboard/friends',
    CHALLENGE: (id: string) => `/api/leaderboard/challenge/${id}`,
  },
  // Social routes
  SOCIAL: {
    FRIENDS: '/api/social/friends',
    FRIEND_REQUEST: '/api/social/friend-request',
    ACCEPT_REQUEST: (id: string) => `/api/social/friend-request/${id}/accept`,
    FEED: '/api/social/feed',
  },
};

// Page routes
export const PAGE_ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  CHALLENGES: '/challenges',
  CHALLENGE_DETAIL: (id: string) => `/challenges/${id}`,
  ACTIVITIES: '/activities',
  PROGRESS: '/progress',
  LEADERBOARD: '/leaderboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  SOCIAL: '/social',
};

