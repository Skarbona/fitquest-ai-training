'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchUserProfile } from '@/store/slices/userSlice';
import { fetchActivities } from '@/store/slices/activitiesSlice';
import { Loader } from '@/components/common';
import { DashboardStats, StreakCounter, RecentActivities, QuickActions } from '@/components/dashboard';

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const { profile, loading: profileLoading } = useAppSelector((state) => state.user);
  const { list: activities } = useAppSelector((state) => state.activities);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchUserProfile());
      dispatch(fetchActivities());
    }
  }, [dispatch, isAuthenticated]);

  if (profileLoading === 'loading') {
    return <Loader />;
  }

  const stats = {
    totalWorkouts: profile?.stats?.totalWorkouts || 0,
    totalDistance: profile?.stats?.totalDistance || 0,
    totalDuration: profile?.stats?.totalDuration || 0,
    currentStreak: profile?.stats?.currentStreak || 0,
  };

  const safeActivities = activities || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {user?.name}!</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentActivities activities={safeActivities} />
        </div>
        <div className="space-y-6">
          <StreakCounter 
            currentStreak={stats.currentStreak} 
            longestStreak={profile?.stats?.longestStreak || 0}
          />
          <QuickActions />
        </div>
      </div>
    </div>
  );
}

