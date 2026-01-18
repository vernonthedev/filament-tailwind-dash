import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  ChartBarSquareIcon,
  Cog6ToothIcon,
  DocumentChartBarIcon,
  HomeIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { label: 'Dashboard', icon: HomeIcon, path: '/' },
  { label: 'Users', icon: UsersIcon, path: '/users' },
  { label: 'Reports', icon: DocumentChartBarIcon, path: '/reports' },
  { label: 'Analytics', icon: ChartBarSquareIcon, path: '/analytics' },
  { label: 'Settings', icon: Cog6ToothIcon, path: '/settings' },
];

export const Sidebar: React.FC = () => {
  return (
    <aside
      className="
        hidden
        border-r border-gray-200 bg-white
        dark:border-gray-700 dark:bg-gray-800
        md:flex md:w-64 md:flex-col
      "
    >
      {/* Brand */}
      <div className="flex h-16 items-center border-b border-gray-200 px-4 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-lg font-bold text-white">
            F
          </div>
          <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
            Filament
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-2 text-sm">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              className={({ isActive }) => [
                'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400'
                  : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700',
              ].join(' ')}
            >
              <Icon className="h-6 w-6" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="border-t border-gray-200 p-3 dark:border-gray-700">
        <div className="flex items-center gap-3">
          <img
            className="h-9 w-9 rounded-full"
            src="https://i.pravatar.cc/48?u=jane-doe"
            alt="Jane Doe"
          />
          <div className="flex flex-col">
            <p className="font-semibold text-gray-900 dark:text-white">
              Jane Doe
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};