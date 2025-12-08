import { ChallengeCard } from '../ChallengeCard';
import type { Challenge } from '@/types';

interface ChallengeListProps {
  challenges: Challenge[];
  onJoin?: (id: string) => void;
}

export function ChallengeList({ challenges, onJoin }: ChallengeListProps) {
  if (challenges.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No challenges found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {challenges.map((challenge) => (
        <ChallengeCard
          key={challenge.id}
          challenge={challenge}
          onJoin={onJoin}
        />
      ))}
    </div>
  );
}

