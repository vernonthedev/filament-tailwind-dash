import React from 'react';
import { ThemeProvider } from './theme/ThemeProvider';
import { AppRoutes } from './routes';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppRoutes />
    </ThemeProvider>
  );
};