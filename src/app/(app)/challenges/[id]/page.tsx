'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { ChallengeDetail } from '@/components/challenges';
import type { Challenge } from '@/types';

export default function ChallengeDetailPage() {
  const params = useParams();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isJoined, setIsJoined] = useState(false);
  const [userProgress, setUserProgress] = useState(0);

  useEffect(() => {
    const fetchChallenge = async () => {
      try {
        const response = await fetch(`/api/challenges/${params.id}`);
        const data = await response.json();
        setChallenge(data);
      } catch (error) {
        console.error('Failed to fetch challenge:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchChallenge();
  }, [params.id]);

  const handleJoin = () => {
    setIsJoined(true);
  };

  const handleLeave = () => {
    setIsJoined(false);
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p>Loading...</p>
      </div>
    );
  }

  if (!challenge) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p>Challenge not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <ChallengeDetail
        challenge={challenge}
        userProgress={userProgress}
        onJoin={handleJoin}
        onLeave={handleLeave}
        isJoined={isJoined}
      />
    </div>
  );
}

