// useToast hook (works with Redux UI slice)
import { useAppDispatch } from '@/store/hooks';
import { showToast, hideToast } from '@/store/slices/uiSlice';
import { useCallback } from 'react';

export function useToast() {
  const dispatch = useAppDispatch();

  const toast = useCallback(
    (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
      dispatch(showToast({ message, type }));

      // Auto-hide after 3 seconds
      setTimeout(() => {
        dispatch(hideToast());
      }, 3000);
    },
    [dispatch]
  );

  const success = useCallback((message: string) => toast(message, 'success'), [toast]);
  const error = useCallback((message: string) => toast(message, 'error'), [toast]);
  const info = useCallback((message: string) => toast(message, 'info'), [toast]);
  const warning = useCallback((message: string) => toast(message, 'warning'), [toast]);

  return {
    toast,
    success,
    error,
    info,
    warning,
  };
}

