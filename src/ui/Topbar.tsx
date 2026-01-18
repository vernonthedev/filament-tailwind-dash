import React from 'react';
import {
  BellIcon,
  Bars3Icon,
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon,
} from '@heroicons/react/24/outline';
import { useTheme } from '../theme/ThemeProvider';

export const Topbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className="
        sticky top-0 z-30
        border-b border-gray-200 bg-white/75
        dark:border-gray-700 dark:bg-gray-800/75
        backdrop-blur-lg
      "
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile menu + Search */}
        <div className="flex items-center gap-4">
          <button className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white md:hidden">
            <Bars3Icon className="h-6 w-6" />
          </button>

          {/* Search */}
          <div className="hidden w-64 md:block">
            <div
              className="
                flex h-10 items-center gap-2 rounded-lg border border-gray-200
                bg-white px-3 text-sm text-gray-500
                focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500
                dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400
              "
            >
              <MagnifyingGlassIcon className="h-5 w-5" />
              <input
                type="text"
                placeholder="Search..."
                className="h-full w-full bg-transparent text-gray-900 placeholder:text-gray-500 focus:outline-none dark:text-white dark:placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Right: Theme, notifications, user */}
        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="
              inline-flex h-10 w-10 items-center justify-center
              rounded-lg text-gray-500
              hover:bg-gray-100 hover:text-gray-900
              dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white
            "
          >
            {theme === 'dark' ? (
              <SunIcon className="h-6 w-6" />
            ) : (
              <MoonIcon className="h-6 w-6" />
            )}
          </button>

          {/* Notifications */}
          <button
            className="
              inline-flex h-10 w-10 items-center justify-center
              rounded-lg text-gray-500
              hover:bg-gray-100 hover:text-gray-900
              dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white
            "
          >
            <BellIcon className="h-6 w-6" />
          </button>

          {/* User */}
          <button
            className="
              h-10 w-10 items-center justify-center rounded-full
              bg-gray-200
              sm:flex
            "
          >
              <img
                className="h-10 w-10 rounded-full"
                src="https://i.pravatar.cc/48?u=jane-doe"
                alt="Jane Doe"
              />
          </button>
        </div>
      </div>
    </header>
  );
};