'use client';

import { useState, useEffect } from 'react';
import { useAppSelector } from '@/store/hooks';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Avatar } from '@/components/shared/Avatar';
import type { Activity } from '@/types';

interface ActivityFeedProps {
  friendsOnly?: boolean;
}

export function ActivityFeed({ friendsOnly = false }: ActivityFeedProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const currentUser = useAppSelector(state => state.auth.user);

  useEffect(() => {
    loadActivities();
  }, [page, friendsOnly]);

  const loadActivities = async () => {
    setLoading(true);
    try {
      const endpoint = friendsOnly ? '/api/activities/friends' : '/api/activities/feed';
      const response = await fetch(`${endpoint}?page=${page}&limit=20`);
      const data = await response.json();
      
      if (page === 1) {
        setActivities(data.activities || []);
      } else {
        setActivities(prev => [...prev, ...(data.activities || [])]);
      }
    } catch (error) {
      console.error('Failed to load feed');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (activityId: string) => {
    try {
      await fetch(`/api/activities/${activityId}/like`, {
        method: 'POST',
      });
      
      setActivities(prev => prev.map(activity => {
        if (activity.id === activityId) {
          const hasLiked = activity.likes?.includes(currentUser?.id || '');
          return {
            ...activity,
            likes: hasLiked 
              ? activity.likes?.filter(id => id !== currentUser?.id)
              : [...(activity.likes || []), currentUser?.id || ''],
          };
        }
        return activity;
      }));
    } catch (error) {
      console.error('Failed to like activity');
    }
  };

  const getActivityIcon = (type: string) => {
    const icons: Record<string, string> = {
      workout: '💪',
      running: '🏃',
      cycling: '🚴',
      swimming: '🏊',
      yoga: '🧘',
      steps: '👣',
      wellness: '🧠',
    };
    return icons[type] || '✨';
  };

  const formatTimeAgo = (date: string) => {
    const now = new Date();
    const activityDate = new Date(date);
    const diffInMs = now.getTime() - activityDate.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    
    if (diffInMinutes < 1) return 'just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return activityDate.toLocaleDateString();
  };

  if (loading && page === 1) {
    return (
      <Card>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const hasLiked = activity.likes?.includes(currentUser?.id || '');
        const likeCount = activity.likes?.length || 0;
        const commentCount = activity.comments?.length || 0;

        return (
          <Card key={activity.id}>
            <CardContent>
              <div className="flex items-start gap-3">
                <Avatar 
                  src={activity.user?.avatar} 
                  name={activity.user?.name || 'User'}
                  size="md"
                />
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-900">
                      {activity.user?.name || 'Unknown User'}
                    </span>
                    <span className="text-sm text-gray-500">
                      {formatTimeAgo(activity.createdAt || activity.date)}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">{getActivityIcon(activity.type)}</span>
                    <span className="text-gray-700">
                      completed a <span className="font-medium">{activity.type}</span> workout
                    </span>
                  </div>
                  
                  <div className="flex gap-4 text-sm text-gray-600 mb-3">
                    {activity.duration && (
                      <div>⏱️ {activity.duration} min</div>
                    )}
                    {activity.distance && (
                      <div>📏 {activity.distance} km</div>
                    )}
                    {activity.calories && (
                      <div>🔥 {activity.calories} cal</div>
                    )}
                  </div>
                  
                  {activity.notes && (
                    <p className="text-gray-700 mb-3 text-sm">
                      {activity.notes}
                    </p>
                  )}
                  
                  <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
                    <button
                      onClick={() => handleLike(activity.id)}
                      className={`flex items-center gap-1 text-sm transition-colors ${
                        hasLiked 
                          ? 'text-red-600 font-medium' 
                          : 'text-gray-500 hover:text-red-600'
                      }`}
                    >
                      <span>{hasLiked ? '❤️' : '🤍'}</span>
                      {likeCount > 0 && <span>{likeCount}</span>}
                    </button>
                    
                    <button className="flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors">
                      <span>💬</span>
                      {commentCount > 0 && <span>{commentCount}</span>}
                    </button>
                    
                    <button className="text-sm text-gray-500 hover:text-primary-600 transition-colors">
                      🔗 Share
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
      
      {activities.length > 0 && (
        <button
          onClick={() => setPage(p => p + 1)}
          disabled={loading}
          className="w-full py-3 text-sm font-medium text-primary-600 hover:text-primary-700 disabled:opacity-50"
        >
          {loading ? 'Loading...' : 'Load More'}
        </button>
      )}
      
      {!loading && activities.length === 0 && (
        <Card>
          <CardContent>
            <div className="text-center py-8 text-gray-500">
              <p className="text-lg mb-2">No activities yet</p>
              <p className="text-sm">Start following friends to see their activities!</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

