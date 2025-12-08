'use client';

import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchChallenges } from '@/store/slices/challengesSlice';
import { Loader } from '@/components/common';
import { ChallengeList, ChallengeFilters } from '@/components/challenges';
import type { ChallengeFilters as FilterType } from '@/types';

export default function ChallengesPage() {
  const dispatch = useAppDispatch();
  const { all: challenges, loading } = useAppSelector((state) => state.challenges);
  const [filteredChallenges, setFilteredChallenges] = useState(challenges);

  useEffect(() => {
    dispatch(fetchChallenges());
  }, [dispatch]);

  useEffect(() => {
    setFilteredChallenges(challenges);
  }, [challenges]);

  const handleFilterChange = (filters: FilterType) => {
    let filtered = [...challenges];

    if (filters.type) {
      filtered = filtered.filter((c) => c.type === filters.type);
    }
    if (filters.category) {
      filtered = filtered.filter((c) => c.category === filters.category);
    }
    if (filters.difficulty) {
      filtered = filtered.filter((c) => c.difficulty === filters.difficulty);
    }

    setFilteredChallenges(filtered);
  };

  const handleJoin = (id: string) => {
    console.log('Joining challenge:', id);
  };

  if (loading === 'loading') {
    return <Loader />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Challenges</h1>
        <p className="text-gray-600 mt-2">Browse and join fitness challenges</p>
      </div>

      <ChallengeFilters onFilterChange={handleFilterChange} />

      <ChallengeList challenges={filteredChallenges} onJoin={handleJoin} />
    </div>
  );
}

