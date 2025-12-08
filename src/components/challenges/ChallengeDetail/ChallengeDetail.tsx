import { Card, CardHeader, CardTitle, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common';
import type { Challenge } from '@/types';

interface ChallengeDetailProps {
  challenge: Challenge;
  userProgress?: number;
  onJoin?: () => void;
  onLeave?: () => void;
  isJoined?: boolean;
}

export function ChallengeDetail({
  challenge,
  userProgress = 0,
  onJoin,
  onLeave,
  isJoined = false,
}: ChallengeDetailProps) {
  return (
    <div className="space-y-6">
      {challenge.imageUrl && (
        <img
          src={challenge.imageUrl}
          alt={challenge.title}
          className="w-full h-64 object-cover rounded-lg"
        />
      )}

      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{challenge.title}</h1>
        <p className="text-gray-600">{challenge.description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Challenge Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-500">Type</p>
              <p className="text-lg font-semibold capitalize">{challenge.type}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Category</p>
              <p className="text-lg font-semibold capitalize">{challenge.category}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Difficulty</p>
              <p className="text-lg font-semibold capitalize">{challenge.difficulty}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Points</p>
              <p className="text-lg font-semibold text-primary-600">{challenge.points}</p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm text-gray-500 mb-2">Goal</p>
            <p className="text-xl font-bold">
              {challenge.goal?.target} {challenge.goal?.unit}
            </p>
          </div>

          {isJoined && (
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-500">Your Progress</p>
                <p className="text-sm font-medium">{userProgress}%</p>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all"
                  style={{ width: `${userProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          <div className="mt-6">
            {isJoined ? (
              <Button variant="outline" onClick={onLeave} className="w-full">
                Leave Challenge
              </Button>
            ) : (
              <Button variant="primary" onClick={onJoin} className="w-full">
                Join Challenge
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Participants</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-primary-600">{challenge.participantsCount}</p>
          <p className="text-sm text-gray-600">people are taking this challenge</p>
        </CardContent>
      </Card>
    </div>
  );
}
