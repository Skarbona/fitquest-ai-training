// useActivities hook
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchActivities } from '@/store/slices/activitiesSlice';

export function useActivities() {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useAppSelector((state) => state.activities);

  useEffect(() => {
    dispatch(fetchActivities());
  }, [dispatch]);

  const refetch = () => {
    dispatch(fetchActivities());
  };

  return {
    activities: list,
    isLoading: loading === 'loading',
    error,
    refetch,
  };
}

