import { ActivityCard } from '@/components/activities/ActivityCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import type { Activity } from '@/types';

interface RecentActivitiesProps {
  activities: Activity[];
  limit?: number;
}

export function RecentActivities({ activities, limit = 5 }: RecentActivitiesProps) {
  const recentActivities = activities ? activities.slice(0, limit) : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        {recentActivities.length === 0 ? (
          <p className="text-gray-600 text-center py-4">
            No recent activities
          </p>
        ) : (
          <div className="space-y-2">
            {recentActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

