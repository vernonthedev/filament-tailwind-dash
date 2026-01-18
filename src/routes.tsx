import { useRoutes } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { UsersPage } from './pages/UsersPage';
import { SettingsPage } from './pages/SettingsPage';
import { ReportsPage } from './pages/ReportsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AdminLayout } from './layout/AdminLayout';

export const AppRoutes = () => {
  const routes = useRoutes([
    {
      path: '/',
      element: <AdminLayout />,
      children: [
        { index: true, element: <DashboardPage /> },
        { path: 'users', element: <UsersPage /> },
        { path: 'settings', element: <SettingsPage /> },
        { path: 'reports', element: <ReportsPage /> },
        { path: 'analytics', element: <AnalyticsPage /> },
      ],
    },
  ]);
  return routes;
};
