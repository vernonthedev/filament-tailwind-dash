import React from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { StatWidget } from '../ui/StatWidget';
import { ChartBarSquareIcon, CurrencyDollarIcon, UserIcon, UsersIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Track your application's performance and user engagement metrics.
        </p>
      </header>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatWidget
          label="Total Users"
          value="12,847"
          trend="+12.5%"
          description="Active users this month"
          icon={UsersIcon}
        />
        <StatWidget
          label="Page Views"
          value="284,392"
          trend="+8.2%"
          description="Total page views"
          icon={ChartBarSquareIcon}
        />
        <StatWidget
          label="Conversion Rate"
          value="3.24%"
          trend="+0.8%"
          description="User to customer rate"
          icon={ArrowTrendingUpIcon}
        />
        <StatWidget
          label="Revenue"
          value="$48,392"
          trend="-2.1%"
          description="Monthly recurring revenue"
          icon={CurrencyDollarIcon}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="User Growth" description="Monthly active users over time" />
          <CardBody>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-center">
                <ChartBarSquareIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  User Growth Chart
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Chart implementation coming soon
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Traffic Sources" description="Where your visitors come from" />
          <CardBody>
            <div className="h-64 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="text-center">
                <ArrowTrendingUpIcon className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Traffic Sources Chart
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">
                  Chart implementation coming soon
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader title="Recent Activity" description="Latest user interactions and events" />
        <CardBody className="p-0">
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
             <table className="w-full text-base text-left border-collapse">
               <thead className="bg-gray-50 text-sm font-medium normal-case text-gray-900 border-b border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-4">Event</th>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {[
                  { event: 'User Registration', user: 'john.doe@example.com', timestamp: '2026-01-18 14:32', details: 'New user signup' },
                  { event: 'Purchase Completed', user: 'jane.smith@example.com', timestamp: '2026-01-18 13:45', details: '$299.00 order' },
                  { event: 'Login', user: 'bob.wilson@example.com', timestamp: '2026-01-18 12:22', details: 'Successful login' },
                  { event: 'Profile Update', user: 'alice.johnson@example.com', timestamp: '2026-01-18 11:15', details: 'Changed password' },
                  { event: 'Support Ticket', user: 'charlie.brown@example.com', timestamp: '2026-01-18 10:08', details: 'Technical issue' },
                ].map((activity, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-5 font-medium text-gray-900 dark:text-white">
                      {activity.event}
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {activity.user}
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {activity.timestamp}
                    </td>
                    <td className="px-6 py-5 text-right text-gray-600 dark:text-gray-300">
                      {activity.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
