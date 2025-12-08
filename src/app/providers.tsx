'use client';

import { Provider } from 'react-redux';
import { useEffect } from 'react';
import { store } from '@/store';
import { setAuth } from '@/store/slices/authSlice';
import { AuthProvider, ThemeProvider } from '@/context';
import { STORAGE_KEYS } from '@/constants';

function StoreHydration() {
  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        store.dispatch(setAuth({ user, token }));
      } catch (error) {
        console.error('Failed to hydrate auth state');
      }
    }
  }, []);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AuthProvider>
          <StoreHydration />
          {children}
        </AuthProvider>
      </ThemeProvider>
    </Provider>
  );
}

