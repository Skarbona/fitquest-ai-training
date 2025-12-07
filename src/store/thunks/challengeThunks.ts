import { createAsyncThunk } from '@reduxjs/toolkit';
import type { Challenge } from '@/types';

export const fetchChallenges = createAsyncThunk(
  'challenges/fetchAll',
  async (filters?: { type?: string; status?: string }, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();
      if (filters?.type) params.append('type', filters.type);
      if (filters?.status) params.append('status', filters.status);

      const response = await fetch(`/api/challenges?${params.toString()}`);
      
      if (!response.ok) {
        return rejectWithValue('Failed to fetch challenges');
      }

      const data = await response.json();
      return data.challenges;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchChallengeById = createAsyncThunk(
  'challenges/fetchById',
  async (challengeId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/challenges/${challengeId}`);
      
      if (!response.ok) {
        return rejectWithValue('Challenge not found');
      }

      const data = await response.json();
      return data.challenge;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const joinChallenge = createAsyncThunk(
  'challenges/join',
  async (challengeId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/challenges/${challengeId}/join`, {
        method: 'POST',
      });

      if (!response.ok) {
        const error = await response.json();
        return rejectWithValue(error.message || 'Failed to join challenge');
      }

      const data = await response.json();
      return data.challenge;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const leaveChallenge = createAsyncThunk(
  'challenges/leave',
  async (challengeId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/challenges/${challengeId}/leave`, {
        method: 'POST',
      });

      if (!response.ok) {
        return rejectWithValue('Failed to leave challenge');
      }

      return challengeId;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateChallengeProgress = createAsyncThunk(
  'challenges/updateProgress',
  async ({ challengeId, progress }: { challengeId: string; progress: number }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/challenges/${challengeId}/progress`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ progress }),
      });

      if (!response.ok) {
        return rejectWithValue('Failed to update progress');
      }

      const data = await response.json();
      return { challengeId, progress: data.progress };
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchUserChallenges = createAsyncThunk(
  'challenges/fetchUserChallenges',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/challenges/user');
      
      if (!response.ok) {
        return rejectWithValue('Failed to fetch user challenges');
      }

      const data = await response.json();
      return data.challenges;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

