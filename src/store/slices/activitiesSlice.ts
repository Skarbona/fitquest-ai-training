// Activities slice
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { activityApi } from '@/lib/api';
import type { Activity, ActivityFormData } from '@/types';
import type { LoadingState } from '@/types/common';

interface ActivitiesState {
  list: Activity[];
  loading: LoadingState;
  error: string | null;
}

const initialState: ActivitiesState = {
  list: [],
  loading: 'idle',
  error: null,
};

// Async thunks
export const fetchActivities = createAsyncThunk('activities/fetchAll', async () => {
  const response = await activityApi.list();
  return response;
});

export const createActivity = createAsyncThunk(
  'activities/create',
  async (data: ActivityFormData) => {
    const response = await activityApi.create(data);
    return response;
  }
);

export const updateActivity = createAsyncThunk(
  'activities/update',
  async ({ id, data }: { id: string; data: Partial<ActivityFormData> }) => {
    const response = await activityApi.update(id, data);
    return response;
  }
);

export const deleteActivity = createAsyncThunk('activities/delete', async (id: string) => {
  await activityApi.delete(id);
  return id;
});

const activitiesSlice = createSlice({
  name: 'activities',
  initialState,
  reducers: {
    clearActivities: (state) => {
      state.list = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch activities
      .addCase(fetchActivities.pending, (state) => {
        state.loading = 'loading';
      })
      .addCase(fetchActivities.fulfilled, (state, action) => {
        state.loading = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchActivities.rejected, (state, action) => {
        state.loading = 'failed';
        state.error = action.error.message || 'Failed to fetch activities';
      })
      // Create activity
      .addCase(createActivity.fulfilled, (state, action) => {
        state.list.unshift(action.payload); // Add to beginning
      })
      // Update activity
      .addCase(updateActivity.fulfilled, (state, action) => {
        const index = state.list.findIndex((a) => a.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      // Delete activity
      .addCase(deleteActivity.fulfilled, (state, action) => {
        state.list = state.list.filter((a) => a.id !== action.payload);
      });
  },
});

export const { clearActivities } = activitiesSlice.actions;
export default activitiesSlice.reducer;

