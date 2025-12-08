import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import type { UserStats } from '@/types';

interface DashboardStatsProps {
  stats: UserStats;
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      title: 'Total Workouts',
      value: stats.totalWorkouts,
      icon: '🏋️',
      color: 'text-blue-600',
    },
    {
      title: 'Total Distance',
      value: `${stats.totalDistance.toFixed(1)} km`,
      icon: '📏',
      color: 'text-green-600',
    },
    {
      title: 'Total Duration',
      value: `${Math.floor(stats.totalDuration / 60)}h ${stats.totalDuration % 60}m`,
      icon: '⏱️',
      color: 'text-purple-600',
    },
    {
      title: 'Current Streak',
      value: `${stats.currentStreak} days`,
      icon: '🔥',
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <Card key={index}>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>
                  {stat.value}
                </p>
              </div>
              <span className="text-4xl">{stat.icon}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

