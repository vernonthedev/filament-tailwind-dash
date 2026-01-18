import React from 'react';
import { ThemeProvider } from './theme/ThemeProvider';
import { DashboardPage } from './pages/DashboardPage';

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <DashboardPage />
    </ThemeProvider>
  );
};