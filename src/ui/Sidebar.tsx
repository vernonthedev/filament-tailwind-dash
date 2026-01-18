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
        border-r border-border/80 dark:border-border-dark/80
        bg-surface dark:bg-surface-dark
        shadow-soft/40
        md:flex md:flex-col md:w-64
      "
    >
      <div className="flex h-16 items-center border-b border-border/70 dark:border-border-dark/70 px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-lg font-semibold">
            F
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight">
              Filament‑like
            </span>
            <span className="text-xs text-muted dark:text-muted-dark">
              Admin Panel
            </span>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 text-sm">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.active;
          return (
            <button
              key={item.label}
              className={[
                'flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left transition-colors',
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

      <div className="border-t border-border/70 dark:border-border-dark/70 px-4 py-3 text-xs text-muted dark:text-muted-dark">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="space-y-0.5">
            <p className="text-xs font-medium text-slate-800 dark:text-slate-100">
              Jane Doe
            </p>
            <p className="text-[11px] text-muted dark:text-muted-dark">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};