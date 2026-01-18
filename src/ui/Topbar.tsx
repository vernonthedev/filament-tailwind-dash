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
        sticky top-0 z-40
        border-b border-border/80 dark:border-border-dark/80
        bg-surface/80 dark:bg-surface-dark/80
        backdrop-blur
      "
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 bg-surface text-slate-700 hover:bg-slate-50 dark:border-border-dark/70 dark:bg-surface-dark dark:text-slate-200 dark:hover:bg-slate-900/80 md:hidden">
            <Menu className="h-4 w-4" />
          </button>

          <div className="hidden flex-col md:flex">
            <span className="text-xs font-semibold uppercase tracking-[0.09em] text-muted dark:text-muted-dark">
              Dashboard
            </span>
            <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Overview
            </span>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <div className="hidden max-w-md flex-1 items-center md:flex">
            <div
              className="
                flex h-9 w-full items-center gap-2 rounded-lg border
                border-border/80 bg-surface px-3 text-xs text-muted
                shadow-sm shadow-slate-950/5
                dark:border-border-dark/80 dark:bg-surface-dark dark:text-muted-dark
              "
            >
              <Search className="h-3.5 w-3.5" />
              <input
                type="text"
                placeholder="Search..."
                className="h-full w-full bg-transparent text-xs text-slate-900 placeholder:text-muted focus:outline-none dark:text-slate-100 dark:placeholder:text-muted-dark"
              />
            </div>
          </div>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="
              inline-flex h-9 w-9 items-center justify-center
              rounded-lg border border-border/80 bg-surface text-slate-700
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

          <button
            className="
              inline-flex h-9 w-9 items-center justify-center
              rounded-lg border border-border/80 bg-surface text-slate-700
              shadow-sm shadow-slate-950/5
              hover:bg-slate-100
              dark:border-border-dark/80 dark:bg-surface-dark dark:text-slate-100 dark:hover:bg-slate-900/80
            "
          >
            <Bell className="h-4 w-4" />
          </button>

          <button
            className="
              flex items-center gap-2 rounded-lg border border-border/80 bg-surface px-2 py-1.5
              shadow-sm shadow-slate-950/5
              hover:bg-slate-100
              dark:border-border-dark/80 dark:bg-surface-dark dark:hover:bg-slate-900/80
            "
          >
            <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-500" />
            <div className="hidden text-left text-xs md:block">
              <div className="font-medium text-slate-900 dark:text-slate-100">
                Jane Doe
              </div>
              <div className="text-[11px] text-muted dark:text-muted-dark">
                Administrator
              </div>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};