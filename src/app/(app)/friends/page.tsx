'use client';

import { FriendsList } from '@/components/social';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Input, Button } from '@/components/common';
import { useState } from 'react';

export default function FriendsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Friends</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Find Friends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button variant="primary">Search</Button>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">Friend Requests</h2>
            <Card>
              <CardContent>
                <p className="text-gray-600 text-center py-4">
                  No pending friend requests
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div>
          <FriendsList />
        </div>
      </div>
    </div>
  );
}

