import Link from 'next/link';
import { Button } from '@/components/common';
import type { Challenge } from '@/types';

interface ChallengeCardProps {
  challenge: Challenge;
  onJoin?: (id: string) => void;
}

export function ChallengeCard({ challenge, onJoin }: ChallengeCardProps) {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-800',
    medium: 'bg-yellow-100 text-yellow-800',
    hard: 'bg-red-100 text-red-800',
  };

  const categoryIcons = {
    cardio: '🏃',
    strength: '💪',
    flexibility: '🧘',
    wellness: '🧠',
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {challenge.imageUrl && (
        <img
          src={challenge.imageUrl}
          alt={challenge.title}
          className="w-full h-48 object-cover"
        />
      )}
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">{categoryIcons[challenge.category]}</span>
          <span className={`text-xs px-2 py-1 rounded font-medium ${difficultyColors[challenge.difficulty]}`}>
            {challenge.difficulty}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {challenge.title}
        </h3>
        
        <p className="text-sm text-gray-600 mb-4">
          {challenge.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500">Goal</p>
            <p className="text-sm font-medium">
              {challenge.goal.target} {challenge.goal.unit}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Points</p>
            <p className="text-sm font-medium text-primary-600">
              {challenge.points}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Participants</p>
            <p className="text-sm font-medium">
              {challenge.participantsCount}
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Link href={`/challenges/${challenge.id}`} className="flex-1">
            <Button variant="outline" className="w-full">
              View Details
            </Button>
          </Link>
          {onJoin && (
            <Button
              variant="primary"
              onClick={() => onJoin(challenge.id)}
              className="flex-1"
            >
              Join
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

