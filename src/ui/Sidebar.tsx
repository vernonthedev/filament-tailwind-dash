import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ChartBarSquareIcon,
  Cog6ToothIcon,
  DocumentChartBarIcon,
  HomeIcon,
  UsersIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CubeIcon,
  DocumentTextIcon,
  LockClosedIcon,
  ArrowRightOnRectangleIcon,
  UserPlusIcon,
  ExclamationTriangleIcon,
  BellIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { label: 'Dashboard', icon: HomeIcon, path: '/' },
  { label: 'Users', icon: UsersIcon, path: '/users' },
  { label: 'Reports', icon: DocumentChartBarIcon, path: '/reports' },
  { label: 'Analytics', icon: ChartBarSquareIcon, path: '/analytics' },
  { label: 'Components', icon: CubeIcon, path: '/components' },
  { label: 'Logs', icon: DocumentTextIcon, path: '/logs' },
  { label: 'Notifications', icon: BellIcon, path: '/notifications' },
  { label: 'Sign In Template', icon: ArrowRightOnRectangleIcon, path: '/signin-template' },
  { label: 'Sign Up Template', icon: UserPlusIcon, path: '/signup-template' },
  { label: 'Forgot Password Template', icon: LockClosedIcon, path: '/forgot-password-template' },
  { label: '404 Template', icon: ExclamationTriangleIcon, path: '/404-template' },
  { label: 'Settings', icon: Cog6ToothIcon, path: '/settings' },
];

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  return (
    <aside
      className={`
        hidden
        border-r border-gray-200 bg-white
        dark:border-gray-700 dark:bg-gray-800
        md:flex md:flex-col transition-all duration-300 ease-in-out overflow-visible
        ${isCollapsed ? 'md:w-16' : 'md:w-64'}
      `}
    >
      {/* Brand */}
      <div className={`flex h-16 items-center border-b border-gray-200 px-4 dark:border-gray-700 ${isCollapsed ? 'justify-center' : ''}`}>
        <div className={`flex items-center gap-3 ${isCollapsed ? 'gap-0' : ''}`}>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-lg font-bold text-white">
            F
          </div>
          {!isCollapsed && (
            <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
              Filament
            </span>
          )}
        </div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="ml-auto p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRightIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          ) : (
            <ChevronLeftIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          )}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-visible p-2 text-sm">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="relative group">
              <NavLink
                to={item.path}
                className={({ isActive }) => [
                  `flex w-full items-center ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3'} rounded-lg py-2 text-left text-sm font-medium transition-colors`,
                  isActive
                    ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400'
                    : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700',
                ].join(' ')}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className={`h-6 w-6 ${isCollapsed ? '' : ''}`} />
                {!isCollapsed && <span>{item.label}</span>}
              </NavLink>
              {isCollapsed && (
                <div className="absolute left-full ml-3 top-1/2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-[9999] transform -translate-y-1/2">
                  {item.label}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User footer */}
      <div className={`border-t border-gray-200 p-3 dark:border-gray-700 ${isCollapsed ? 'flex justify-center' : ''}`}>
        <div className={`flex items-center ${isCollapsed ? 'flex-col gap-2' : 'gap-3'}`}>
          <img
            className="h-9 w-9 rounded-full"
            src="https://i.pravatar.cc/48?u=jane-doe"
            alt="Jane Doe"
          />
          {!isCollapsed && (
            <div className="flex flex-col">
              <p className="font-semibold text-gray-900 dark:text-white">
                Jane Doe
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Administrator
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};