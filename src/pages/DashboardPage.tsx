import React from 'react';
import { StatWidget } from '../ui/StatWidget';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { ChartBarSquareIcon, CurrencyDollarIcon, UserIcon, UsersIcon } from '@heroicons/react/24/outline';

export const DashboardPage: React.FC = () => {
  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatWidget
          label="Users"
          value="1,234"
          trend="+12.3%"
          description="Total registered users"
          icon={UsersIcon}
        />
        <StatWidget
          label="Active Sessions"
          value="89"
          trend="+4.7%"
          description="Currently active sessions"
          icon={ChartBarSquareIcon}
        />
        <StatWidget
          label="Revenue"
          value="USD 12,430"
          trend="+8.1%"
          description="Net revenue this week"
          icon={CurrencyDollarIcon}
        />
        <StatWidget
          label="Churn rate"
          value="2.3%"
          description="Rolling 30‑day churn"
          icon={UserIcon}
        />
      </div>

      {/* Content row */}
      <div className="mt-6">
        {/* Recent users table */}
        <Card>
          <CardHeader
            title="Recent users"
            description="Latest user registrations."
          />
          <CardBody className="p-0">
            <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-xs font-semibold uppercase text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                  <tr>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Email</th>
                    <th className="px-6 py-3">Role</th>
                    <th className="px-6 py-3">Registered</th>
                    <th className="px-6 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {[
                    {
                      name: 'Alice Johnson',
                      email: 'alice@example.com',
                      role: 'Admin',
                      date: '2026‑01‑15',
                      status: 'Active',
                    },
                    {
                      name: 'Bob Smith',
                      email: 'bob@example.com',
                      role: 'Editor',
                      date: '2026‑01‑14',
                      status: 'Active',
                    },
                    {
                      name: 'Carol Chen',
                      email: 'carol@example.com',
                      role: 'User',
                      date: '2026‑01‑13',
                      status: 'Invited',
                    },
                  ].map((user) => (
                    <tr key={user.email} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                        {user.name}
                      </td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                        {user.role}
                      </td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                        {user.date}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            user.status === 'Active'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400'
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
    </>
  );
};