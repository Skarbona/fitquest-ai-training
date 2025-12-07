'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Badge } from '@/components/shared/Badge';
import type { Achievement } from '@/types';

interface AchievementGalleryProps {
  achievements: Achievement[];
  unlockedIds: string[];
}

export function AchievementGallery({ achievements, unlockedIds }: AchievementGalleryProps) {
  const [filter, setFilter] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const filteredAchievements = achievements.filter(achievement => {
    const isUnlocked = unlockedIds.includes(achievement.id);
    if (filter === 'unlocked') return isUnlocked;
    if (filter === 'locked') return !isUnlocked;
    return true;
  });

  const unlockedCount = achievements.filter(a => unlockedIds.includes(a.id)).length;
  const totalCount = achievements.length;
  const progressPercentage = Math.round((unlockedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Achievement Gallery</CardTitle>
            <div className="text-sm text-gray-600">
              {unlockedCount} / {totalCount} unlocked
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Progress</span>
              <span className="text-sm font-semibold text-primary-600">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({totalCount})
            </button>
            <button
              onClick={() => setFilter('unlocked')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'unlocked' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Unlocked ({unlockedCount})
            </button>
            <button
              onClick={() => setFilter('locked')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'locked' 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Locked ({totalCount - unlockedCount})
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredAchievements.map((achievement) => {
              const isUnlocked = unlockedIds.includes(achievement.id);
              return (
                <button
                  key={achievement.id}
                  onClick={() => setSelectedAchievement(achievement)}
                  className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                    isUnlocked 
                      ? 'border-primary-300 bg-primary-50' 
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className={`text-4xl ${!isUnlocked && 'grayscale'}`}>
                      {achievement.icon || '🏆'}
                    </div>
                    <div className="text-xs font-medium text-center text-gray-900">
                      {achievement.name}
                    </div>
                    {isUnlocked && (
                      <Badge variant="success" size="sm">
                        ✓ Unlocked
                      </Badge>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {selectedAchievement && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedAchievement(null)}
        >
          <Card className="max-w-md w-full" onClick={(e) => e.stopPropagation()}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{selectedAchievement.name}</span>
                <button 
                  onClick={() => setSelectedAchievement(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center gap-4">
                <div className={`text-6xl ${!unlockedIds.includes(selectedAchievement.id) && 'grayscale'}`}>
                  {selectedAchievement.icon || '🏆'}
                </div>
                <p className="text-gray-600 text-center">
                  {selectedAchievement.description}
                </p>
                {selectedAchievement.requirement && (
                  <div className="w-full p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Requirement:</span> {selectedAchievement.requirement}
                    </p>
                  </div>
                )}
                {unlockedIds.includes(selectedAchievement.id) ? (
                  <Badge variant="success">Unlocked</Badge>
                ) : (
                  <Badge variant="secondary">Locked</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

