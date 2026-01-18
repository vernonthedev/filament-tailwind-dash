import React, { useState } from 'react';
import { StatWidget } from '../ui/StatWidget';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Pagination } from '../ui/Pagination';
import { Chart } from '../ui/Chart';
import { ChartBarSquareIcon, CurrencyDollarIcon, UserIcon, UsersIcon } from '@heroicons/react/24/outline';

export const DashboardPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const recentUsers = [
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
    // Add more for demo
    {
      name: 'David Wilson',
      email: 'david@example.com',
      role: 'User',
      date: '2026‑01‑12',
      status: 'Active',
    },
    {
      name: 'Eve Davis',
      email: 'eve@example.com',
      role: 'Editor',
      date: '2026‑01‑11',
      status: 'Inactive',
    },
    {
      name: 'Frank Miller',
      email: 'frank@example.com',
      role: 'User',
      date: '2026‑01‑10',
      status: 'Active',
    },
  ];

  const totalPages = Math.ceil(recentUsers.length / itemsPerPage);
  const paginatedUsers = recentUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Quick Stats Chart */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader title="Revenue Overview" description="Monthly revenue for the past 6 months" />
            <CardBody>
              <Chart
                type="area"
                data={[
                  { name: 'Jul', revenue: 24000 },
                  { name: 'Aug', revenue: 13980 },
                  { name: 'Sep', revenue: 98000 },
                  { name: 'Oct', revenue: 39080 },
                  { name: 'Nov', revenue: 48000 },
                  { name: 'Dec', revenue: 38000 },
                ]}
                dataKey="revenue"
                height={250}
              />
            </CardBody>
          </Card>
        </div>

        {/* Traffic Sources */}
        <div>
          <Card>
            <CardHeader title="Traffic Breakdown" description="Visitor sources this month" />
            <CardBody>
              <Chart
                type="pie"
                data={[
                  { name: 'Direct', value: 45 },
                  { name: 'Search', value: 30 },
                  { name: 'Social', value: 15 },
                  { name: 'Email', value: 10 },
                ]}
                dataKey="value"
                height={250}
              />
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Recent users table */}
      <div className="mt-6">
        <Card>
          <CardHeader
            title="Recent users"
            description="Latest user registrations."
          />
          <CardBody className="p-0">
           <div className="overflow-x-auto">
             <table className="w-full text-base text-left border-collapse">
               <thead className="bg-gray-50 text-sm font-medium normal-case text-gray-900 border-b border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Registered</th>
                  <th className="px-6 py-4 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {paginatedUsers.map((user) => (
                  <tr key={user.email} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-5 font-medium text-gray-900 dark:text-white">
                      {user.name}
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {user.email}
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {user.role}
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {user.date}
                    </td>
                    <td className="px-6 py-5 text-right">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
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
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
          </CardBody>
        </Card>
      </div>
    </>
  );
};