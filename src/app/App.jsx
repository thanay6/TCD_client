import { useEffect, useRef } from 'react';
import { RouterProvider } from 'react-router-dom';

import router from './router';
import AppProviders from './providers';
import useAuthStore from '../features/auth/store/authStore';

const App = () => {
  const checkAuth = useAuthStore(
    (state) => state.checkAuth
  );
  const isLoading = useAuthStore(
    (state) => state.isLoading
  );
  const authCheckStarted = useRef(false);

  useEffect(() => {
    if (authCheckStarted.current) {
      return;
    }

    authCheckStarted.current = true;
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
      }}>
        Loading TCD...
      </div>
    );
  }

  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  );
};

export default App;