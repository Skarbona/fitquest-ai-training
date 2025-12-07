import { useAuth as useAuthContext } from '@/context/AuthContext';
import { useAppSelector } from '@/store/hooks';

export function useAuth() {
  const contextAuth = useAuthContext();
  const reduxAuth = useAppSelector((state) => state.auth);

  return {
    ...contextAuth,
    reduxUser: reduxAuth.user,
    reduxIsAuthenticated: reduxAuth.isAuthenticated,
  };
}

