import React from 'react';
import {
  Bell,
  Menu,
  Search,
  SunMedium,
  MoonStar,
} from 'lucide-react';
import { useTheme } from '../theme/ThemeProvider';

export const Topbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className="
        sticky top-0 z-30
        border-b border-border/70 dark:border-border-dark/70
        bg-surface/95 dark:bg-surface-dark/95
        backdrop-blur-sm
      "
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile menu + page title */}
        <div className="flex items-center gap-3">
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border/80 bg-surface text-slate-700 hover:bg-slate-50 dark:border-border-dark/80 dark:bg-surface-dark dark:text-slate-200 dark:hover:bg-slate-900/80 md:hidden">
            <Menu className="h-4 w-4" />
          </button>

          <div className="flex flex-col">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted dark:text-muted-dark">
              Dashboard
            </span>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Overview
            </span>
          </div>
        </div>

        {/* Right: Search, theme, notifications, user */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="hidden w-56 md:block">
            <div
              className="
                flex h-8 items-center gap-2 rounded-md border
                border-border/80 bg-surface px-2.5 text-[0.8rem] text-muted
                shadow-sm shadow-slate-950/5
                dark:border-border-dark/80 dark:bg-surface-dark dark:text-muted-dark
              "
            >
              <Search className="h-3.5 w-3.5" />
              <input
                type="text"
                placeholder="Search..."
                className="h-full w-full bg-transparent text-[0.78rem] text-slate-900 placeholder:text-muted focus:outline-none dark:text-slate-100 dark:placeholder:text-muted-dark"
              />
            </div>
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="
              inline-flex h-8 w-8 items-center justify-center
              rounded-md border border-border/80 bg-surface text-slate-700
              shadow-sm shadow-slate-950/5
              hover:bg-slate-100
              dark:border-border-dark/80 dark:bg-surface-dark dark:text-slate-100 dark:hover:bg-slate-900/80
            "
          >
            {theme === 'dark' ? (
              <SunMedium className="h-4 w-4" />
            ) : (
              <MoonStar className="h-4 w-4" />
            )}
          </button>

          {/* Notifications */}
          <button
            className="
              inline-flex h-8 w-8 items-center justify-center
              rounded-md border border-border/80 bg-surface text-slate-700
              shadow-sm shadow-slate-950/5
              hover:bg-slate-100
              dark:border-border-dark/80 dark:bg-surface-dark dark:text-slate-100 dark:hover:bg-slate-900/80
            "
          >
            <Bell className="h-4 w-4" />
          </button>

          {/* User */}
          <button
            className="
              hidden items-center gap-2 rounded-md border border-border/80 bg-surface px-2.5 py-1.5
              text-[0.8rem] shadow-sm shadow-slate-950/5
              hover:bg-slate-100
              dark:border-border-dark/80 dark:bg-surface-dark dark:text-slate-100 dark:hover:bg-slate-900/80
              sm:flex
            "
          >
            <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500" />
            <div className="flex flex-col">
              <span className="font-medium leading-tight">Jane Doe</span>
              <span className="text-[0.7rem] text-muted dark:text-muted-dark leading-tight">
                Administrator
              </span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};