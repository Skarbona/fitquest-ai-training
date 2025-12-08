// useChallenges hook
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchChallenges, setFilters } from '@/store/slices/challengesSlice';
import type { ChallengeFilters } from '@/types';

export function useChallenges(initialFilters?: ChallengeFilters) {
  const dispatch = useAppDispatch();
  const { all, filters, loading, error } = useAppSelector((state) => state.challenges);

  useEffect(() => {
    if (initialFilters) {
      dispatch(setFilters(initialFilters));
    }
    dispatch(fetchChallenges(initialFilters));
  }, [dispatch, initialFilters]);

  const refetch = () => {
    dispatch(fetchChallenges(filters));
  };

  const updateFilters = (newFilters: ChallengeFilters) => {
    dispatch(setFilters(newFilters));
    dispatch(fetchChallenges(newFilters));
  };

  return {
    challenges: all,
    filters,
    isLoading: loading === 'loading',
    error,
    refetch,
    updateFilters,
  };
}

