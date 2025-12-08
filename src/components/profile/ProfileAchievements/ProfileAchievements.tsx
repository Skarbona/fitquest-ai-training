import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';

interface Achievement {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt: Date;
}

interface ProfileAchievementsProps {
  achievements: Achievement[];
}

export function ProfileAchievements({ achievements }: ProfileAchievementsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Achievements</CardTitle>
      </CardHeader>
      <CardContent>
        {achievements.length === 0 ? (
          <p className="text-gray-600 text-center py-4">
            No achievements yet. Keep working out!
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-4xl block mb-2">{achievement.icon}</span>
                <p className="font-semibold text-sm text-gray-900">
                  {achievement.name}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

