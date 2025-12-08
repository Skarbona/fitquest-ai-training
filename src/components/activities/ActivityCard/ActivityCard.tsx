import { formatDate, formatDuration, formatDistance, formatCalories } from '@/lib/utils';
import type { Activity } from '@/types';

interface ActivityCardProps {
  activity: Activity;
  onDelete?: (id: string) => void;
}

export function ActivityCard({ activity, onDelete }: ActivityCardProps) {
  const typeIcons = {
    workout: '🏋️',
    steps: '👟',
    wellness: '🧘',
    custom: '✨',
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <span className="text-3xl">{typeIcons[activity.type]}</span>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-gray-900 capitalize">
                {activity.type}
              </h3>
              <span className="text-xs text-gray-500">
                {formatDate(activity.date, 'MMM dd')}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-gray-600">
              {activity.metrics.duration && (
                <span>⏱️ {formatDuration(activity.metrics.duration)}</span>
              )}
              {activity.metrics.distance && (
                <span>📏 {formatDistance(activity.metrics.distance)}</span>
              )}
              {activity.metrics.calories && (
                <span>🔥 {formatCalories(activity.metrics.calories)}</span>
              )}
            </div>

            {activity.notes && (
              <p className="text-sm text-gray-600 mt-2 italic">
                "{activity.notes}"
              </p>
            )}
          </div>
        </div>

        {onDelete && (
          <button
            onClick={() => onDelete(activity.id)}
            className="text-gray-400 hover:text-red-600 text-xl"
            title="Delete activity"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

