import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Pagination } from '../ui/Pagination';
import { StatWidget } from '../ui/StatWidget';
import { Chart } from '../ui/Chart';
import { ChartBarSquareIcon, CurrencyDollarIcon, UserIcon, UsersIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

export const AnalyticsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const activityData = [
    { event: 'User Registration', user: 'john.doe@example.com', timestamp: '2026-01-18 14:32', details: 'New user signup' },
    { event: 'Purchase Completed', user: 'jane.smith@example.com', timestamp: '2026-01-18 13:45', details: '$299.00 order' },
    { event: 'Login', user: 'bob.wilson@example.com', timestamp: '2026-01-18 12:22', details: 'Successful login' },
    { event: 'Profile Update', user: 'alice.johnson@example.com', timestamp: '2026-01-18 11:15', details: 'Changed password' },
    { event: 'Support Ticket', user: 'charlie.brown@example.com', timestamp: '2026-01-18 10:08', details: 'Technical issue' },
    // Add more data for pagination demo
    { event: 'User Registration', user: 'diana.prince@example.com', timestamp: '2026-01-18 09:30', details: 'New user signup' },
    { event: 'Purchase Completed', user: 'bruce.wayne@example.com', timestamp: '2026-01-18 08:45', details: '$199.00 order' },
    { event: 'Login', user: 'clark.kent@example.com', timestamp: '2026-01-18 07:22', details: 'Successful login' },
    { event: 'Profile Update', user: 'lois.lane@example.com', timestamp: '2026-01-18 06:15', details: 'Changed avatar' },
    { event: 'Support Ticket', user: 'peter.parker@example.com', timestamp: '2026-01-18 05:08', details: 'Bug report' },
    { event: 'User Registration', user: 'tony.stark@example.com', timestamp: '2026-01-17 14:32', details: 'New user signup' },
    { event: 'Purchase Completed', user: 'natasha.romanoff@example.com', timestamp: '2026-01-17 13:45', details: '$399.00 order' },
  ];

  const totalPages = Math.ceil(activityData.length / itemsPerPage);
  const paginatedActivities = activityData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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
            <Chart
              type="area"
              data={[
                { name: 'Jan', users: 4000 },
                { name: 'Feb', users: 3000 },
                { name: 'Mar', users: 5000 },
                { name: 'Apr', users: 4500 },
                { name: 'May', users: 6000 },
                { name: 'Jun', users: 5500 },
                { name: 'Jul', users: 7000 },
                { name: 'Aug', users: 6500 },
                { name: 'Sep', users: 8000 },
                { name: 'Oct', users: 7500 },
                { name: 'Nov', users: 9000 },
                { name: 'Dec', users: 8500 },
              ]}
              dataKey="users"
              height={250}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Traffic Sources" description="Where your visitors come from" />
          <CardBody>
            <Chart
              type="pie"
              data={[
                { name: 'Direct', value: 35 },
                { name: 'Social Media', value: 25 },
                { name: 'Search Engines', value: 20 },
                { name: 'Email', value: 15 },
                { name: 'Referral', value: 5 },
              ]}
              dataKey="value"
              height={250}
            />
          </CardBody>
        </Card>
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Revenue Trend" description="Monthly revenue over time" />
          <CardBody>
            <Chart
              type="line"
              data={[
                { name: 'Jan', revenue: 24000 },
                { name: 'Feb', revenue: 13980 },
                { name: 'Mar', revenue: 98000 },
                { name: 'Apr', revenue: 39080 },
                { name: 'May', revenue: 48000 },
                { name: 'Jun', revenue: 38000 },
                { name: 'Jul', revenue: 43000 },
                { name: 'Aug', revenue: 52000 },
                { name: 'Sep', revenue: 49000 },
                { name: 'Oct', revenue: 61000 },
                { name: 'Nov', revenue: 58000 },
                { name: 'Dec', revenue: 67000 },
              ]}
              dataKey="revenue"
              height={250}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Page Views" description="Daily page views for the last 30 days" />
          <CardBody>
            <Chart
              type="bar"
              data={[
                { name: 'Day 1', views: 1200 },
                { name: 'Day 5', views: 1900 },
                { name: 'Day 10', views: 1800 },
                { name: 'Day 15', views: 2200 },
                { name: 'Day 20', views: 2100 },
                { name: 'Day 25', views: 2400 },
                { name: 'Day 30', views: 2600 },
              ]}
              dataKey="views"
              height={250}
            />
          </CardBody>
        </Card>
      </div>

      {/* More Analytics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader title="Device Types" description="User devices breakdown" />
          <CardBody>
            <Chart
              type="pie"
              data={[
                { name: 'Desktop', value: 55 },
                { name: 'Mobile', value: 35 },
                { name: 'Tablet', value: 10 },
              ]}
              dataKey="value"
              height={200}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Top Pages" description="Most visited pages" />
          <CardBody>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Dashboard</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">2,847</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Users</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">1,923</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Analytics</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">1,456</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Reports</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">987</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Settings</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">654</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Conversion Funnel" description="User journey completion" />
          <CardBody>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Visitors</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">10,000</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Sign-ups</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">3,200</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '32%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Active Users</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">1,847</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '18.47%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Paying Customers</span>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">324</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-primary-600 h-2 rounded-full" style={{ width: '3.24%' }}></div>
                </div>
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
                {paginatedActivities.map((activity, index) => (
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
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
