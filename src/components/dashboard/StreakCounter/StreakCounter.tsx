import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';

interface StreakCounterProps {
  currentStreak: number;
  longestStreak: number;
}

export function StreakCounter({ currentStreak, longestStreak }: StreakCounterProps) {
  const flames = Array.from({ length: Math.min(currentStreak, 7) }, (_, i) => i);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Streak</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 mb-4">
            {flames.map((i) => (
              <span key={i} className="text-3xl animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                🔥
              </span>
            ))}
          </div>
          
          <p className="text-5xl font-bold text-orange-500 mb-2">
            {currentStreak}
          </p>
          <p className="text-gray-600 mb-4">
            {currentStreak === 1 ? 'day' : 'days'} in a row
          </p>

          {longestStreak > currentStreak && (
            <p className="text-sm text-gray-500">
              Personal best: {longestStreak} days
            </p>
          )}

          {currentStreak === 0 && (
            <p className="text-sm text-gray-600 mt-4">
              Complete a workout today to start your streak!
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

