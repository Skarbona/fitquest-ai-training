'use client';

import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import type { Activity } from '@/types';

interface WeeklyProgressProps {
  activities: Activity[];
  weekOffset?: number;
}

export function WeeklyProgress({ activities, weekOffset = 0 }: WeeklyProgressProps) {
  const weekData = useMemo(() => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() - (weekOffset * 7));
    startOfWeek.setHours(0, 0, 0, 0);
    
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);
    
    const weekActivities = activities.filter(activity => {
      const activityDate = new Date(activity.date);
      return activityDate >= startOfWeek && activityDate <= endOfWeek;
    });
    
    const days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayActivities = weekActivities.filter(a => 
        a.date.startsWith(dateStr)
      );
      
      return {
        date: dateStr,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: date.getDate(),
        activities: dayActivities,
        duration: dayActivities.reduce((sum, a) => sum + (a.duration || 0), 0),
        calories: dayActivities.reduce((sum, a) => sum + (a.calories || 0), 0),
        isToday: dateStr === new Date().toISOString().split('T')[0],
      };
    });
    
    return {
      days,
      totalActivities: weekActivities.length,
      totalDuration: weekActivities.reduce((sum, a) => sum + (a.duration || 0), 0),
      totalCalories: weekActivities.reduce((sum, a) => sum + (a.calories || 0), 0),
      activeDays: days.filter(d => d.activities.length > 0).length,
    };
  }, [activities, weekOffset]);

  const maxDuration = Math.max(...weekData.days.map(d => d.duration), 1);
  
  const getBarHeight = (duration: number) => {
    return (duration / maxDuration) * 100;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Weekly Progress</CardTitle>
          <div className="text-sm text-gray-600">
            {weekData.activeDays}/7 active days
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-blue-600 font-semibold">
                {weekData.totalActivities}
              </div>
              <div className="text-gray-600 text-xs">Activities</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="text-green-600 font-semibold">
                {Math.floor(weekData.totalDuration / 60)}h {weekData.totalDuration % 60}m
              </div>
              <div className="text-gray-600 text-xs">Duration</div>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <div className="text-orange-600 font-semibold">
                {weekData.totalCalories.toLocaleString()}
              </div>
              <div className="text-gray-600 text-xs">Calories</div>
            </div>
          </div>

          <div className="relative">
            <div className="flex items-end justify-between gap-2 h-48">
              {weekData.days.map((day, index) => {
                const barHeight = getBarHeight(day.duration);
                const hasActivities = day.activities.length > 0;
                
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full h-40 flex items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all hover:opacity-80 cursor-pointer ${
                          hasActivities
                            ? day.isToday
                              ? 'bg-primary-500'
                              : 'bg-primary-400'
                            : 'bg-gray-200'
                        }`}
                        style={{ height: `${barHeight}%` }}
                        title={`${day.dayName} ${day.dayNumber}: ${day.duration} min, ${day.activities.length} activities`}
                      >
                        {hasActivities && (
                          <div className="flex flex-col items-center justify-end h-full pb-2">
                            <span className="text-xs font-medium text-white">
                              {day.activities.length}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <div className={`text-xs font-medium ${
                        day.isToday ? 'text-primary-600' : 'text-gray-600'
                      }`}>
                        {day.dayName}
                      </div>
                      <div className={`text-xs ${
                        day.isToday ? 'text-primary-500' : 'text-gray-400'
                      }`}>
                        {day.dayNumber}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 text-xs text-gray-600 pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary-500 rounded"></div>
              <span>Today</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary-400 rounded"></div>
              <span>Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-200 rounded"></div>
              <span>Inactive</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

