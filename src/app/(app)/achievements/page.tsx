'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Badge } from '@/components/shared';

export default function AchievementsPage() {
  const achievements = [
    {
      id: '1',
      name: 'First Workout',
      description: 'Complete your first workout',
      icon: '🌟',
      unlocked: true,
      unlockedAt: '2025-01-01',
    },
    {
      id: '2',
      name: 'Week Warrior',
      description: 'Complete 7 days in a row',
      icon: '🔥',
      unlocked: true,
      unlockedAt: '2025-01-08',
    },
    {
      id: '3',
      name: 'Month Master',
      description: 'Complete 30 days in a row',
      icon: '💪',
      unlocked: false,
    },
    {
      id: '4',
      name: 'Century',
      description: 'Log 100 workouts',
      icon: '💯',
      unlocked: false,
    },
    {
      id: '5',
      name: 'Marathon Runner',
      description: 'Run a total of 42km',
      icon: '🏃',
      unlocked: false,
    },
    {
      id: '6',
      name: 'Zen Master',
      description: 'Complete 50 meditation sessions',
      icon: '🧘',
      unlocked: false,
    },
  ];

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Achievements</h1>
        <p className="text-gray-600">
          You've unlocked {unlockedCount} of {achievements.length} achievements
        </p>
      </div>

      <div className="mb-6">
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-primary-600 h-3 rounded-full transition-all"
            style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((achievement) => (
          <Card key={achievement.id}>
            <CardContent>
              <div
                className={`text-center p-6 ${
                  achievement.unlocked ? '' : 'opacity-50 grayscale'
                }`}
              >
                <span className="text-6xl block mb-4">{achievement.icon}</span>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {achievement.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {achievement.description}
                </p>
                {achievement.unlocked ? (
                  <Badge variant="success">
                    Unlocked {achievement.unlockedAt}
                  </Badge>
                ) : (
                  <Badge variant="default">Locked</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

