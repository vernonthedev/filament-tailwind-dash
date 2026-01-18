import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../ui/Sidebar';
import { Topbar } from '../ui/Topbar';

export const AdminLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-background text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Content area */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <Topbar />

        {/* Page wrapper */}
        <div className="flex-1">
          <main className="mx-auto w-full max-w-7xl space-y-6 px-4 pt-6 pb-8 sm:px-6 lg:px-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};