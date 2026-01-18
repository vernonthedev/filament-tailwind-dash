import React from 'react';
import { StatWidget } from '../ui/StatWidget';
import { Card, CardBody, CardHeader } from '../ui/Card';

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
        />
        <StatWidget
          label="Active Sessions"
          value="89"
          trend="+4.7%"
          description="Currently active sessions"
        />
        <StatWidget
          label="Revenue"
          value="USD 12,430"
          trend="+8.1%"
          description="Net revenue this week"
        />
        <StatWidget
          label="Churn rate"
          value="2.3%"
          description="Rolling 30‑day churn"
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
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase text-gray-500 dark:bg-gray-700/50 dark:text-gray-400">
                  <tr>
                    <th className="px-6 py-3 text-left font-medium">Name</th>
                    <th className="px-6 py-3 text-left font-medium">Email</th>
                    <th className="px-6 py-3 text-left font-medium">Role</th>
                    <th className="px-6 py-3 text-left font-medium">Registered</th>
                    <th className="px-6 py-3 text-right font-medium">Status</th>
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
                    <tr key={user.email} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="whitespace-nowrap px-6 py-4 font-medium text-gray-900 dark:text-white">
                        {user.name}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-gray-500 dark:text-gray-400">
                        {user.email}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-gray-500 dark:text-gray-400">
                        {user.role}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-gray-500 dark:text-gray-400">
                        {user.date}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            user.status === 'Active'
                              ? 'bg-success-100 text-success-800 dark:bg-success-900/50 dark:text-success-400'
                              : 'bg-warning-100 text-warning-800 dark:bg-warning-900/50 dark:text-warning-400'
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