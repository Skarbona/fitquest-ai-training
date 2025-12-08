import { ActivityCard } from '../ActivityCard';
import type { Activity } from '@/types';

interface ActivityListProps {
  activities: Activity[];
  onDelete?: (id: string) => void;
}

export function ActivityList({ activities, onDelete }: ActivityListProps) {
  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
        <p className="text-gray-600">No activities logged yet</p>
        <p className="text-sm text-gray-500 mt-2">Start tracking your fitness journey!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <ActivityCard key={activity.id} activity={activity} onDelete={onDelete} />
      ))}
    </div>
  );
}
