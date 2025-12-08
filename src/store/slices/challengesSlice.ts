// Challenges slice
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { challengeApi } from '@/lib/api';
import type { Challenge, ChallengeFilters } from '@/types';
import type { LoadingState } from '@/types/common';

interface ChallengesState {
  all: Challenge[];
  myChallenges: Challenge[];
  selectedChallenge: Challenge | null;
  filters: ChallengeFilters;
  loading: LoadingState;
  error: string | null;
}

const initialState: ChallengesState = {
  all: [],
  myChallenges: [],
  selectedChallenge: null,
  filters: {},
  loading: 'idle',
  error: null,
};

// Async thunks
export const fetchChallenges = createAsyncThunk(
  'challenges/fetchAll',
  async (filters?: ChallengeFilters) => {
    const response = await challengeApi.list(filters);
    return response;
  }
);

export const fetchChallengeById = createAsyncThunk(
  'challenges/fetchById',
  async (id: string) => {
    const response = await challengeApi.getById(id);
    return response;
  }
);

export const joinChallenge = createAsyncThunk('challenges/join', async (id: string) => {
  const response = await challengeApi.join(id);
  return response;
});

export const fetchMyChallenges = createAsyncThunk('challenges/fetchMy', async () => {
  const response = await challengeApi.getMyChallenges();
  return response;
});

const challengesSlice = createSlice({
  name: 'challenges',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<ChallengeFilters>) => {
      state.filters = action.payload;
    },
    clearSelectedChallenge: (state) => {
      state.selectedChallenge = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all challenges
      .addCase(fetchChallenges.pending, (state) => {
        state.loading = 'loading';
      })
      .addCase(fetchChallenges.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.all = action.payload;
      })
      .addCase(fetchChallenges.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message || 'Failed to fetch challenges';
      })
      // Fetch challenge by ID
      .addCase(fetchChallengeById.fulfilled, (state, action) => {
        state.selectedChallenge = action.payload;
      })
      // Fetch my challenges
      .addCase(fetchMyChallenges.fulfilled, (state, action) => {
        state.myChallenges = action.payload;
      })
      // Join challenge
      .addCase(joinChallenge.fulfilled, (state, action) => {
        state.myChallenges.push(action.payload);
      });
  },
});

export const { setFilters, clearSelectedChallenge } = challengesSlice.actions;
export default challengesSlice.reducer;

