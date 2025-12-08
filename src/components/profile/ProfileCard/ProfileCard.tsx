'use client';

import { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Avatar } from '@/components/shared/Avatar';
import { Button } from '@/components/common';
import type { User } from '@/types';

interface ProfileCardProps {
  user: User;
  isOwnProfile?: boolean;
  onFollow?: () => void;
  onUnfollow?: () => void;
  onEdit?: () => void;
}

export function ProfileCard({ 
  user, 
  isOwnProfile = false,
  onFollow,
  onUnfollow,
  onEdit,
}: ProfileCardProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFollowToggle = async () => {
    if (isFollowing && onUnfollow) {
      await onUnfollow();
      setIsFollowing(false);
    } else if (!isFollowing && onFollow) {
      await onFollow();
      setIsFollowing(true);
    }
  };

  const handleAvatarClick = () => {
    if (isOwnProfile && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      
      await fetch('/api/users/avatar', {
        method: 'POST',
        body: formData,
      });
      
    } catch (error) {
      console.error('Failed to upload avatar');
    } finally {
      setIsUploading(false);
    }
  };

  const stats = [
    {
      label: 'Workouts',
      value: user.stats?.totalWorkouts || 0,
    },
    {
      label: 'Followers',
      value: user.followers?.length || 0,
    },
    {
      label: 'Following',
      value: user.following?.length || 0,
    },
    {
      label: 'Achievements',
      value: user.achievements?.length || 0,
    },
  ];

  return (
    <Card>
      <CardContent>
        <div className="flex flex-col items-center text-center pt-6">
          <div className="relative mb-4">
            <div 
              onClick={handleAvatarClick}
              className={`relative ${isOwnProfile ? 'cursor-pointer group' : ''}`}
            >
              <Avatar 
                src={user.avatar} 
                name={user.name}
                size="xl"
              />
              {isOwnProfile && (
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 rounded-full transition-all flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 text-sm">
                    {isUploading ? '...' : '📷'}
                  </span>
                </div>
              )}
            </div>
            
            {user.level && (
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                Level {user.level}
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            {user.name}
          </h2>
          
          {user.username && (
            <p className="text-gray-500 text-sm mb-2">
              @{user.username}
            </p>
          )}

          {user.bio && (
            <p className="text-gray-700 text-sm max-w-md mb-4">
              {user.bio}
            </p>
          )}

          {user.location && (
            <div className="flex items-center gap-1 text-gray-600 text-sm mb-4">
              <span>📍</span>
              <span>{user.location}</span>
            </div>
          )}

          <div className="grid grid-cols-4 gap-4 w-full max-w-md mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-xl font-bold text-gray-900">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {isOwnProfile ? (
            <Button
              onClick={onEdit}
              variant="outline"
              className="w-full max-w-xs"
            >
              Edit Profile
            </Button>
          ) : (
            <Button
              onClick={handleFollowToggle}
              variant={isFollowing ? 'outline' : 'primary'}
              className="w-full max-w-xs"
            >
              {isFollowing ? 'Following' : 'Follow'}
            </Button>
          )}

          {user.badges && user.badges.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-100 w-full">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Featured Badges
              </h3>
              <div className="flex justify-center gap-3">
                {user.badges.slice(0, 5).map((badge, index) => (
                  <div 
                    key={index}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white text-lg shadow-md"
                    title={badge.name}
                  >
                    {badge.icon || '🏆'}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

