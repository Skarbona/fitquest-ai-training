// User slice (profile data, stats, etc.)
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { userApi } from '@/lib/api';
import type { UserProfile } from '@/types';
import type { LoadingState } from '@/types/common';

interface UserState {
  profile: UserProfile | null;
  loading: LoadingState;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  loading: 'idle',
  error: null,
};

// Async thunks
export const fetchUserProfile = createAsyncThunk('user/fetchProfile', async () => {
  const response = await userApi.getProfile();
  return response;
});

export const updateUserProfile = createAsyncThunk(
  'user/updateProfile',
  async (data: Partial<UserProfile>) => {
    const response = await userApi.updateProfile(data);
    return response;
  }
);

export const fetchUserStats = createAsyncThunk('user/fetchStats', async () => {
  const response = await userApi.getStats();
  return response;
});

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserProfile: (state, action: PayloadAction<UserProfile>) => {
      state.profile = action.payload;
    },
    clearUserData: (state) => {
      state.profile = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = 'loading';
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message || 'Failed to fetch profile';
      })
      // Update profile
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
      })
      // Fetch stats
      .addCase(fetchUserStats.fulfilled, (state, action) => {
        if (state.profile) {
          state.profile.stats = action.payload;
        }
      });
  },
});

export const { setUserProfile, clearUserData } = userSlice.actions;
export default userSlice.reducer;

