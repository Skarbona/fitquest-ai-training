'use client';

import { useState } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { createActivity } from '@/store/slices/activitiesSlice';
import { Button } from '@/components/common';
import { useToast } from '@/hooks';

export function QuickLog() {
  const dispatch = useAppDispatch();
  const { success, error } = useToast();
  const [isLogging, setIsLogging] = useState(false);

  const quickActivities = [
    { type: 'workout', label: '30 min Workout', duration: 30 },
    { type: 'workout', label: '1 hour Workout', duration: 60 },
    { type: 'steps', label: '5K Steps', distance: 5 },
    { type: 'steps', label: '10K Steps', distance: 10 },
    { type: 'wellness', label: '10 min Meditation', duration: 10 },
  ];

  const handleQuickLog = async (activity: any) => {
    setIsLogging(true);
    try {
      await dispatch(
        createActivity({
          type: activity.type,
          date: new Date().toISOString(),
          duration: activity.duration,
          distance: activity.distance,
        })
      ).unwrap();
      
      success('Activity logged!');
    } catch (err) {
      error('Failed to log activity');
    } finally {
      setIsLogging(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <h3 className="font-semibold text-gray-900 mb-3">Quick Log</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {quickActivities.map((activity, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() => handleQuickLog(activity)}
            disabled={isLogging}
          >
            {activity.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

