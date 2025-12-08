'use client';

import { Card, CardContent } from '@/components/common/Card';
import type { UserStats } from '@/types';

interface StatsCardsProps {
  stats: UserStats;
  period?: 'week' | 'month' | 'year' | 'all';
}

export function StatsCards({ stats, period = 'all' }: StatsCardsProps) {
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const cards = [
    {
      label: 'Total Workouts',
      value: stats.totalWorkouts || 0,
      icon: '💪',
      change: '+12%',
      trend: 'up',
      color: 'blue',
    },
    {
      label: 'Active Days',
      value: stats.activeDays || 0,
      icon: '📅',
      change: '+8%',
      trend: 'up',
      color: 'green',
    },
    {
      label: 'Total Duration',
      value: formatDuration(stats.totalDuration || 0),
      icon: '⏱️',
      change: '+15%',
      trend: 'up',
      color: 'purple',
    },
    {
      label: 'Calories Burned',
      value: (stats.totalCalories || 0).toLocaleString(),
      icon: '🔥',
      change: '+10%',
      trend: 'up',
      color: 'orange',
    },
    {
      label: 'Distance',
      value: `${(stats.totalDistance || 0).toFixed(1)} km`,
      icon: '📏',
      change: '+5%',
      trend: 'up',
      color: 'indigo',
    },
    {
      label: 'Avg Workout',
      value: formatDuration(Math.floor((stats.totalDuration || 0) / Math.max(stats.totalWorkouts || 1, 1))),
      icon: '📊',
      change: '0%',
      trend: 'neutral',
      color: 'pink',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      blue: 'text-blue-600 bg-blue-50',
      green: 'text-green-600 bg-green-50',
      purple: 'text-purple-600 bg-purple-50',
      orange: 'text-orange-600 bg-orange-50',
      indigo: 'text-indigo-600 bg-indigo-50',
      pink: 'text-pink-600 bg-pink-50',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((card, index) => (
        <Card key={index}>
          <CardContent>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">{card.label}</p>
                <p className="text-2xl font-bold text-gray-900 mb-2">
                  {card.value}
                </p>
                <div className="flex items-center gap-1">
                  <span className={`text-xs font-medium ${
                    card.trend === 'up' ? 'text-green-600' : 
                    card.trend === 'down' ? 'text-red-600' : 
                    'text-gray-500'
                  }`}>
                    {card.trend === 'up' && '↑'}
                    {card.trend === 'down' && '↓'}
                    {card.change}
                  </span>
                  <span className="text-xs text-gray-500">vs last {period}</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg ${getColorClasses(card.color)} flex items-center justify-center text-2xl`}>
                {card.icon}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

