import React from 'react';
import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  BarChart3,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Users', icon: Users },
  { label: 'Reports', icon: FileText },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC = () => {
  return (
    <aside
      className="
        hidden
        border-r border-border/70 dark:border-border-dark/70
        bg-surface dark:bg-surface-dark
        md:flex md:w-64 md:flex-col
      "
    >
      {/* Brand */}
      <div className="flex h-14 items-center border-b border-border/70 px-4 dark:border-border-dark/70">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-[0.75rem] font-semibold text-primary-foreground">
            FA
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight">
              Filament Admin
            </span>
            <span className="text-xs text-muted dark:text-muted-dark">
              Demo panel
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-3 text-sm">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.active;
          return (
            <button
              key={item.label}
              className={[
                'flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[0.82rem] transition',
                isActive
                  ? 'bg-primary/10 text-primary dark:bg-primary/15'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900/60',
              ].join(' ')}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User footer */}
      <div className="border-t border-border/70 px-3 py-3 text-xs text-muted dark:border-border-dark/70 dark:text-muted-dark">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="space-y-0.5">
            <p className="text-[0.8rem] font-medium text-slate-800 dark:text-slate-100">
              Jane Doe
            </p>
            <p className="text-[0.7rem] text-muted dark:text-muted-dark">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};