// Leaderboard slice
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { leaderboardApi } from '@/lib/api';
import type { Leaderboard, LeaderboardType, TimeFrame } from '@/types';
import type { LoadingState } from '@/types/common';

interface LeaderboardState {
  data: Leaderboard | null;
  type: LeaderboardType;
  timeFrame: TimeFrame;
  loading: LoadingState;
  error: string | null;
  lastFetched: number | null; // Timestamp
}

const initialState: LeaderboardState = {
  data: null,
  type: 'global',
  timeFrame: 'weekly',
  loading: 'idle',
  error: null,
  lastFetched: null,
};

// Async thunks
export const fetchGlobalLeaderboard = createAsyncThunk(
  'leaderboard/fetchGlobal',
  async (timeFrame: TimeFrame) => {
    const response = await leaderboardApi.getGlobal(timeFrame);
    return response;
  }
);

export const fetchFriendsLeaderboard = createAsyncThunk(
  'leaderboard/fetchFriends',
  async (timeFrame: TimeFrame) => {
    const response = await leaderboardApi.getFriends(timeFrame);
    return response;
  }
);

export const fetchChallengeLeaderboard = createAsyncThunk(
  'leaderboard/fetchChallenge',
  async (challengeId: string) => {
    const response = await leaderboardApi.getChallenge(challengeId);
    return response;
  }
);

const leaderboardSlice = createSlice({
  name: 'leaderboard',
  initialState,
  reducers: {
    setLeaderboardType: (state, action: PayloadAction<LeaderboardType>) => {
      state.type = action.payload;
    },
    setTimeFrame: (state, action: PayloadAction<TimeFrame>) => {
      state.timeFrame = action.payload;
    },
    // Manual cache invalidation
    invalidateCache: (state) => {
      state.lastFetched = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Global leaderboard
      .addCase(fetchGlobalLeaderboard.pending, (state) => {
        state.loading = 'loading';
      })
      .addCase(fetchGlobalLeaderboard.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.data = action.payload;
        state.type = 'global';
        state.lastFetched = Date.now();
      })
      .addCase(fetchGlobalLeaderboard.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message || 'Failed to fetch leaderboard';
      })
      // Friends leaderboard
      .addCase(fetchFriendsLeaderboard.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.data = action.payload;
        state.type = 'friends';
        state.lastFetched = Date.now();
      })
      // Challenge leaderboard
      .addCase(fetchChallengeLeaderboard.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.data = action.payload;
        state.type = 'challenge';
        state.lastFetched = Date.now();
      });
  },
});

export const { setLeaderboardType, setTimeFrame, invalidateCache } = leaderboardSlice.actions;
export default leaderboardSlice.reducer;

// Selector with stale cache check
export const selectLeaderboardData = (state: { leaderboard: LeaderboardState }) => {
  const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
  const now = Date.now();

  if (
    state.leaderboard.lastFetched &&
    now - state.leaderboard.lastFetched > CACHE_DURATION
  ) {
    console.warn('Leaderboard cache is stale');
  }

  return state.leaderboard.data;
};

