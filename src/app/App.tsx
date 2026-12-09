import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { RootErrorBoundary } from './errors/RootErrorBoundary';
import { AppProviders } from './providers';
import { router } from './router';

export const App: React.FC = () => {
  return (
    <RootErrorBoundary>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </RootErrorBoundary>
  );
};

export default App;
