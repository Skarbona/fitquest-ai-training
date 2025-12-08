'use client';

import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import type { Activity } from '@/types';

interface CalendarHeatmapProps {
  activities: Activity[];
  year?: number;
}

export function CalendarHeatmap({ activities, year = new Date().getFullYear() }: CalendarHeatmapProps) {
  const heatmapData = useMemo(() => {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);
    const dayCount = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    
    const data: { date: string; count: number; level: number }[] = [];
    
    for (let i = 0; i <= dayCount; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayActivities = activities.filter(a => 
        a.date && a.date.startsWith(dateStr)
      );
      
      const count = dayActivities.length;
      let level = 0;
      if (count > 0) level = 1;
      if (count >= 2) level = 2;
      if (count >= 4) level = 3;
      if (count >= 6) level = 4;
      
      data.push({ date: dateStr, count, level });
    }
    
    return data;
  }, [activities, year]);

  const weeks = useMemo(() => {
    const weeksArray: typeof heatmapData[] = [];
    let currentWeek: typeof heatmapData = [];
    
    const startDate = new Date(year, 0, 1);
    const startDayOfWeek = startDate.getDay();
    
    for (let i = 0; i < startDayOfWeek; i++) {
      currentWeek.push({ date: '', count: 0, level: -1 });
    }
    
    heatmapData.forEach((day, index) => {
      currentWeek.push(day);
      
      if (currentWeek.length === 7) {
        weeksArray.push([...currentWeek]);
        currentWeek = [];
      }
    });
    
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push({ date: '', count: 0, level: -1 });
      }
      weeksArray.push(currentWeek);
    }
    
    return weeksArray;
  }, [heatmapData, year]);

  const getLevelColor = (level: number) => {
    if (level === -1) return 'bg-transparent';
    if (level === 0) return 'bg-gray-100';
    if (level === 1) return 'bg-green-200';
    if (level === 2) return 'bg-green-400';
    if (level === 3) return 'bg-green-600';
    return 'bg-green-800';
  };

  const totalActivities = activities.length;
  const activeDays = heatmapData.filter(d => d.count > 0).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity Calendar {year}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex gap-6 text-sm text-gray-600">
          <div>
            Total Activities: <span className="font-semibold text-gray-900">{totalActivities}</span>
          </div>
          <div>
            Active Days: <span className="font-semibold text-gray-900">{activeDays}</span>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="flex gap-1 mb-2 text-xs text-gray-500">
              <div className="w-6"></div>
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month, i) => (
                <div key={month} className="text-center" style={{ width: '80px' }}>
                  {month}
                </div>
              ))}
            </div>
            
            <div className="flex gap-1">
              <div className="flex flex-col gap-1 text-xs text-gray-500 justify-around py-1">
                <div>Mon</div>
                <div>Wed</div>
                <div>Fri</div>
              </div>
              
              <div className="flex gap-1">
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-1">
                    {week.map((day, dayIndex) => (
                      <div
                        key={`${weekIndex}-${dayIndex}`}
                        className={`w-3 h-3 rounded-sm ${getLevelColor(day.level)} hover:ring-2 hover:ring-primary-300 cursor-pointer transition-all`}
                        title={day.date ? `${day.date}: ${day.count} activities` : ''}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mt-4 text-xs text-gray-600">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-gray-100 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-200 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-400 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-600 rounded-sm"></div>
            <div className="w-3 h-3 bg-green-800 rounded-sm"></div>
          </div>
          <span>More</span>
        </div>
      </CardContent>
    </Card>
  );
}

