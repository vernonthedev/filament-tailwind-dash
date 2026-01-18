import { useRoutes } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { UsersPage } from './pages/UsersPage';
import { CreateUserPage } from './pages/CreateUserPage';
import { EditUserPage } from './pages/EditUserPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { ReportsPage } from './pages/ReportsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ComponentsPage } from './pages/ComponentsPage';
import { LogsPage } from './pages/LogsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { WelcomePage } from './pages/WelcomePage';
import { DocumentationPage } from './pages/DocumentationPage';
import { SignInTemplatePage } from './pages/SignInTemplatePage';
import { SignUpTemplatePage } from './pages/SignUpTemplatePage';
import { ForgotPasswordTemplatePage } from './pages/ForgotPasswordTemplatePage';
import { Error404TemplatePage } from './pages/Error404TemplatePage';
import { AdminLayout } from './layout/AdminLayout';

export const AppRoutes = () => {
  const routes = useRoutes([
    // Auth routes (no layout)
    { path: '/login', element: <LoginPage /> },
    { path: '/register', element: <RegisterPage /> },
    { path: '/forgot-password', element: <ForgotPasswordPage /> },

    // Admin routes (with layout)
    {
      path: '/',
      element: <AdminLayout />,
      children: [
        { index: true, element: <DashboardPage /> },
        { path: 'users', element: <UsersPage /> },
        { path: 'users/create', element: <CreateUserPage /> },
        { path: 'users/:id/edit', element: <EditUserPage /> },
        { path: 'profile', element: <ProfilePage /> },
        { path: 'settings', element: <SettingsPage /> },
        { path: 'reports', element: <ReportsPage /> },
        { path: 'analytics', element: <AnalyticsPage /> },
        { path: 'components', element: <ComponentsPage /> },
        { path: 'logs', element: <LogsPage /> },
        { path: 'notifications', element: <NotificationsPage /> },
        { path: 'welcome', element: <WelcomePage /> },
        { path: 'docs', element: <DocumentationPage /> },
        { path: 'signin-template', element: <SignInTemplatePage /> },
        { path: 'signup-template', element: <SignUpTemplatePage /> },
        { path: 'forgot-password-template', element: <ForgotPasswordTemplatePage /> },
        { path: '404-template', element: <Error404TemplatePage /> },
      ],
    },

    // 404 catch-all
    { path: '*', element: <NotFoundPage /> },
  ]);
  return routes;
};
