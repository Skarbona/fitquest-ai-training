'use client';

import { useState, useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { fetchGlobalLeaderboard } from '@/store/slices/leaderboardSlice';
import { LeaderboardTable, LeaderboardFilters } from '@/components/leaderboard';
import { Card } from '@/components/common/Card';

export default function LeaderboardPage() {
  const dispatch = useAppDispatch();
  const { data, loading } = useAppSelector((state) => state.leaderboard);
  const { user } = useAppSelector((state) => state.user);
  const [period, setPeriod] = useState('weekly');
  const [scope, setScope] = useState('global');

  useEffect(() => {
    dispatch(fetchGlobalLeaderboard(period as any));
  }, [dispatch, period]);

  const handleFilterChange = (newPeriod: string, newScope: string) => {
    setPeriod(newPeriod);
    setScope(newScope);
  };

  const entries = Array.isArray(data) ? data : [];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard</h1>
        <p className="text-gray-600">
          See how you rank against other fitness enthusiasts
        </p>
      </div>

      <LeaderboardFilters onFilterChange={handleFilterChange} />

      {loading === 'loading' ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading leaderboard...</p>
        </div>
      ) : entries.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-600">No leaderboard data available</p>
          </div>
        </Card>
      ) : (
        <LeaderboardTable entries={entries} currentUserId={user?.id} />
      )}
    </div>
  );
}

