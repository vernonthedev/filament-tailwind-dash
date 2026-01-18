import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../ui/Sidebar';
import { Topbar } from '../ui/Topbar';

export const AdminLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 text-slate-900 dark:bg-gray-900 dark:text-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Content area */}
      <div className="flex flex-1 flex-col">
        {/* Topbar */}
        <Topbar />

        {/* Page wrapper */}
        <div className="flex-1">
          <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};