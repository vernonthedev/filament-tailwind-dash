import React from 'react';
import { Sidebar } from '../ui/Sidebar';
import { Topbar } from '../ui/Topbar';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-background dark:bg-background-dark text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Content area */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <Topbar />

        {/* Page wrapper */}
        <div className="flex-1">
          {/* Main padding similar to Filament: top 1.5rem, sides 1.5rem, bottom 2rem */}
          <main className="mx-auto w-full max-w-6xl px-4 pt-6 pb-8 sm:px-6 lg:px-8">
            {/* Page header region (breadcrumb/title/actions) */}
            <div className="mb-4 border-b border-border/60 pb-3 text-sm dark:border-border-dark/60">
              {/*
                You can inject page-specific header here if needed; for now,
                children will contain both heading and content.
              */}
            </div>

            <div className="space-y-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};