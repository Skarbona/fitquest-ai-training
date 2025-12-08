import { createAsyncThunk } from '@reduxjs/toolkit';
import type { ActivityFormData, Activity } from '@/types';

export const fetchActivities = createAsyncThunk(
  'activities/fetchAll',
  async (params?: { page?: number; limit?: number }, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams();
      if (params?.page) queryParams.append('page', params.page.toString());
      if (params?.limit) queryParams.append('limit', params.limit.toString());

      const response = await fetch(`/api/activities?${queryParams.toString()}`);
      
      if (!response.ok) {
        return rejectWithValue('Failed to fetch activities');
      }

      const data = await response.json();
      return data.activities;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchActivityById = createAsyncThunk(
  'activities/fetchById',
  async (activityId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/activities/${activityId}`);
      
      if (!response.ok) {
        return rejectWithValue('Activity not found');
      }

      const data = await response.json();
      return data.activity;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createActivity = createAsyncThunk(
  'activities/create',
  async (activityData: ActivityFormData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/activities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(activityData),
      });

      if (!response.ok) {
        const error = await response.json();
        return rejectWithValue(error.message || 'Failed to create activity');
      }

      const data = await response.json();
      return data.activity;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateActivity = createAsyncThunk(
  'activities/update',
  async ({ id, data }: { id: string; data: Partial<ActivityFormData> }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/activities/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        return rejectWithValue('Failed to update activity');
      }

      const result = await response.json();
      return result.activity;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteActivity = createAsyncThunk(
  'activities/delete',
  async (activityId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/activities/${activityId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        return rejectWithValue('Failed to delete activity');
      }

      return activityId;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchActivityStats = createAsyncThunk(
  'activities/fetchStats',
  async (params?: { startDate?: string; endDate?: string }, { rejectWithValue }) => {
    try {
      const queryParams = new URLSearchParams();
      if (params?.startDate) queryParams.append('startDate', params.startDate);
      if (params?.endDate) queryParams.append('endDate', params.endDate);

      const response = await fetch(`/api/activities/stats?${queryParams.toString()}`);
      
      if (!response.ok) {
        return rejectWithValue('Failed to fetch stats');
      }

      const data = await response.json();
      return data.stats;
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

