// Redux store configuration
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import challengesReducer from './slices/challengesSlice';
import activitiesReducer from './slices/activitiesSlice';
import leaderboardReducer from './slices/leaderboardSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    challenges: challengesReducer,
    activities: activitiesReducer,
    leaderboard: leaderboardReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore some paths that might have non-serializable data
        ignoredActions: ['auth/login/fulfilled'],
        ignoredPaths: ['user.data.createdAt'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

