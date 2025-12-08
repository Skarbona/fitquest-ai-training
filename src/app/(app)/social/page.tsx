'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common';
import { Avatar } from '@/components/shared/Avatar';

export default function SocialPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'feed' | 'friends' | 'discover'>('feed');

  const mockActivities = [
    {
      id: '1',
      user: { name: 'Sarah Johnson', avatar: '/images/avatars/default-1.svg' },
      type: 'workout',
      description: 'Completed a 5K run! 🏃‍♀️',
      duration: 30,
      distance: 5,
      calories: 350,
      timeAgo: '2 hours ago',
      likes: 12,
      comments: 3,
      isLiked: false,
    },
    {
      id: '2',
      user: { name: 'Mike Chen', avatar: '/images/avatars/default-2.svg' },
      type: 'challenge',
      description: 'Just joined the 30 Day Challenge! Who\'s with me?',
      timeAgo: '4 hours ago',
      likes: 24,
      comments: 8,
      isLiked: true,
    },
    {
      id: '3',
      user: { name: 'Emma Wilson', avatar: '/images/avatars/default-3.svg' },
      type: 'achievement',
      description: 'Earned the "Week Warrior" badge! 🏆',
      timeAgo: '1 day ago',
      likes: 31,
      comments: 5,
      isLiked: false,
    },
  ];

  const mockFriends = [
    { id: '1', name: 'Alex Rivera', avatar: '/images/avatars/default-1.svg', mutualFriends: 12, status: 'online' },
    { id: '2', name: 'Jordan Lee', avatar: '/images/avatars/default-2.svg', mutualFriends: 8, status: 'offline' },
    { id: '3', name: 'Taylor Kim', avatar: '/images/avatars/default-3.svg', mutualFriends: 15, status: 'online' },
  ];

  const mockSuggestions = [
    { id: '1', name: 'Chris Martinez', avatar: '/images/avatars/default-4.svg', mutualFriends: 5 },
    { id: '2', name: 'Sam Patel', avatar: '/images/avatars/default-5.svg', mutualFriends: 3 },
    { id: '3', name: 'Jamie Brown', avatar: '/images/avatars/default-6.svg', mutualFriends: 7 },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Social</h1>
          <p className="text-gray-600 mt-2">
            Connect with friends and share your fitness journey
          </p>
        </div>
        <Button 
          variant="primary"
          onClick={() => router.push('/friends')}
        >
          Find Friends
        </Button>
      </div>

      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('feed')}
          className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'feed'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
          }`}
        >
          Activity Feed
        </button>
        <button
          onClick={() => setActiveTab('friends')}
          className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'friends'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
          }`}
        >
          Friends
        </button>
        <button
          onClick={() => setActiveTab('discover')}
          className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'discover'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
          }`}
        >
          Discover
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {activeTab === 'feed' && (
            <>
              <Card>
                <CardContent className="pt-4">
                  <div className="flex items-start gap-3">
                    <Avatar name="You" size="md" />
                    <textarea
                      placeholder="Share your fitness journey..."
                      rows={3}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200 resize-none"
                    />
                  </div>
                  <div className="flex justify-end mt-3">
                    <Button variant="primary" size="sm">
                      Post
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {mockActivities.map((activity) => (
                <Card key={activity.id}>
                  <CardContent className="pt-4">
                    <div className="flex items-start gap-3">
                      <Avatar src={activity.user.avatar} name={activity.user.name} size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{activity.user.name}</h3>
                          <span className="text-sm text-gray-500">{activity.timeAgo}</span>
                        </div>
                        <p className="text-gray-700 mb-3">{activity.description}</p>
                        
                        {(activity.duration || activity.distance) && (
                          <div className="flex gap-4 text-sm text-gray-600 mb-3 p-3 bg-gray-50 rounded-lg">
                            {activity.duration && <div>⏱️ {activity.duration} min</div>}
                            {activity.distance && <div>📏 {activity.distance} km</div>}
                            {activity.calories && <div>🔥 {activity.calories} cal</div>}
                          </div>
                        )}

                        <div className="flex items-center gap-6 pt-3 border-t border-gray-100">
                          <button className={`flex items-center gap-2 text-sm transition-colors ${
                            activity.isLiked ? 'text-red-600 font-medium' : 'text-gray-600 hover:text-red-600'
                          }`}>
                            <span>{activity.isLiked ? '❤️' : '🤍'}</span>
                            <span>{activity.likes}</span>
                          </button>
                          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 transition-colors">
                            <span>💬</span>
                            <span>{activity.comments}</span>
                          </button>
                          <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-600 transition-colors">
                            <span>🔗</span>
                            <span>Share</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </>
          )}

          {activeTab === 'friends' && (
            <Card>
              <CardHeader>
                <CardTitle>Your Friends ({mockFriends.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockFriends.map((friend) => (
                    <div key={friend.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <Avatar src={friend.avatar} name={friend.name} size="md" />
                          {friend.status === 'online' && (
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900">{friend.name}</h3>
                          <p className="text-sm text-gray-500">{friend.mutualFriends} mutual friends</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Message
                        </Button>
                        <Button variant="outline" size="sm">
                          View Profile
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'discover' && (
            <Card>
              <CardHeader>
                <CardTitle>People You May Know</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockSuggestions.map((person) => (
                    <div key={person.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-3">
                        <Avatar src={person.avatar} name={person.name} size="md" />
                        <div>
                          <h3 className="font-medium text-gray-900">{person.name}</h3>
                          <p className="text-sm text-gray-500">{person.mutualFriends} mutual friends</p>
                        </div>
                      </div>
                      <Button variant="primary" size="sm">
                        Follow
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Friend Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockSuggestions.slice(0, 3).map((person) => (
                  <div key={person.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar src={person.avatar} name={person.name} size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{person.name}</p>
                        <p className="text-xs text-gray-500">{person.mutualFriends} mutual</p>
                      </div>
                    </div>
                    <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Trending Challenges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">30 Day Challenge</h4>
                  <p className="text-xs text-gray-600 mb-2">2,341 participants</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Join Now
                  </Button>
                </div>
                <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">Summer Shape Up</h4>
                  <p className="text-xs text-gray-600 mb-2">1,892 participants</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Join Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Popular Hashtags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {['#FitnessGoals', '#MorningRun', '#30DayChallenge', '#HealthyLife', '#WorkoutMotivation'].map((tag) => (
                  <button
                    key={tag}
                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-sm text-gray-700 rounded-full transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

