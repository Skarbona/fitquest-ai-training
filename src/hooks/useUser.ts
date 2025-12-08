// useUser hook - for user profile data
import { useAppSelector } from '@/store/hooks';

export function useUser() {
  const { profile, loading, error } = useAppSelector((state) => state.user);

  return {
    user: profile,
    isLoading: loading === 'loading',
    error,
  };
}

