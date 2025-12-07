import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import type { UserStats } from '@/types';

interface ProfileStatsProps {
  stats: UserStats;
}

export function ProfileStats({ stats }: ProfileStatsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-500">Total Workouts</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalWorkouts}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Points</p>
            <p className="text-2xl font-bold text-primary-600">{stats.totalPoints}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Distance</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalDistance.toFixed(1)} km</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Duration</p>
            <p className="text-2xl font-bold text-gray-900">
              {Math.floor(stats.totalDuration / 60)}h
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Current Streak</p>
            <p className="text-2xl font-bold text-orange-500">{stats.currentStreak} 🔥</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Best Streak</p>
            <p className="text-2xl font-bold text-gray-900">{stats.longestStreak} 🏆</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

