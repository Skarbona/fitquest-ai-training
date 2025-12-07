// API endpoint functions
import { apiClient } from './client';
import { API_ROUTES } from '@/constants';
import type { LoginCredentials, RegisterData, AuthResponse } from '@/types/user';
import type { Challenge, ChallengeFilters } from '@/types/challenge';
import type { ActivityFormData, Activity } from '@/types/activity';

// Auth API
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post(API_ROUTES.AUTH.LOGIN, credentials);
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await apiClient.post(API_ROUTES.AUTH.REGISTER, data);
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post(API_ROUTES.AUTH.LOGOUT);
  },

  getMe: async () => {
    const response = await apiClient.get(API_ROUTES.AUTH.ME);
    return response.data;
  },
};

// User API
export const userApi = {
  getProfile: async () => {
    const response = await apiClient.get(API_ROUTES.USERS.PROFILE);
    return response.data;
  },

  updateProfile: async (data: any) => {
    const response = await apiClient.patch(API_ROUTES.USERS.UPDATE, data);
    return response.data;
  },

  getStats: async () => {
    const response = await apiClient.get(API_ROUTES.USERS.STATS);
    return response.data;
  },

  uploadAvatar: async (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    const response = await apiClient.post(API_ROUTES.USERS.AVATAR, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },
};

// Challenge API
export const challengeApi = {
  list: async (filters?: ChallengeFilters): Promise<Challenge[]> => {
    const response = await apiClient.get(API_ROUTES.CHALLENGES.LIST, { params: filters });
    return response.data;
  },

  getById: async (id: string): Promise<Challenge> => {
    const response = await apiClient.get(API_ROUTES.CHALLENGES.DETAIL(id));
    return response.data;
  },

  join: async (id: string) => {
    const response = await apiClient.post(API_ROUTES.CHALLENGES.JOIN(id));
    return response.data;
  },

  getMyChallenges: async () => {
    const response = await apiClient.get(API_ROUTES.CHALLENGES.MY_CHALLENGES);
    return response.data;
  },
};

// Activity API
export const activityApi = {
  create: async (data: ActivityFormData): Promise<Activity> => {
    const response = await apiClient.post(API_ROUTES.ACTIVITIES.CREATE, data);
    return response.data;
  },

  list: async (params?: any): Promise<Activity[]> => {
    const response = await apiClient.get(API_ROUTES.ACTIVITIES.LIST, { params });
    return response.data;
  },

  getById: async (id: string): Promise<Activity> => {
    const response = await apiClient.get(API_ROUTES.ACTIVITIES.DETAIL(id));
    return response.data;
  },

  update: async (id: string, data: Partial<ActivityFormData>) => {
    const response = await apiClient.patch(API_ROUTES.ACTIVITIES.UPDATE(id), data);
    return response.data;
  },

  delete: async (id: string) => {
    await apiClient.delete(API_ROUTES.ACTIVITIES.DELETE(id));
  },

  getStats: async () => {
    const response = await apiClient.get(API_ROUTES.ACTIVITIES.STATS);
    return response.data;
  },
};

// Leaderboard API
export const leaderboardApi = {
  getGlobal: async (timeFrame: string = 'weekly') => {
    const response = await apiClient.get(API_ROUTES.LEADERBOARD.GLOBAL, {
      params: { timeFrame },
    });
    return response.data;
  },

  getFriends: async (timeFrame: string = 'weekly') => {
    const response = await apiClient.get(API_ROUTES.LEADERBOARD.FRIENDS, {
      params: { timeFrame },
    });
    return response.data;
  },

  getChallenge: async (id: string) => {
    const response = await apiClient.get(API_ROUTES.LEADERBOARD.CHALLENGE(id));
    return response.data;
  },
};

