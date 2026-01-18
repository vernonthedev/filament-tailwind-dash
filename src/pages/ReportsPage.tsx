import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Pagination } from '../ui/Pagination';
import { StatWidget } from '../ui/StatWidget';
import { Chart } from '../ui/Chart';
import { DocumentChartBarIcon, CalendarIcon, ArrowDownTrayIcon, EyeIcon, ClockIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

export const ReportsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('last-30-days');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const reports = [
    {
      title: 'User Activity Report',
      description: 'Detailed analysis of user engagement and behavior patterns',
      lastGenerated: '2026-01-18 09:00 AM',
      size: '2.4 MB',
      status: 'Ready',
    },
    {
      title: 'Revenue Report',
      description: 'Financial performance and transaction analysis',
      lastGenerated: '2026-01-17 06:00 PM',
      size: '1.8 MB',
      status: 'Ready',
    },
    {
      title: 'System Performance Report',
      description: 'Server metrics, response times, and uptime statistics',
      lastGenerated: '2026-01-18 12:00 AM',
      size: '3.1 MB',
      status: 'Processing',
    },
    {
      title: 'Security Audit Report',
      description: 'Security events, failed login attempts, and compliance metrics',
      lastGenerated: '2026-01-15 08:00 AM',
      size: '956 KB',
      status: 'Ready',
    },
  ];

  const totalPages = Math.ceil(reports.length / itemsPerPage);
  const paginatedReports = reports.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Reports
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Generate and download detailed reports for your application data.
        </p>
      </header>

      {/* Report Generation Controls */}
      <Card>
        <CardHeader title="Generate New Report" />
        <CardBody>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Report Type
              </label>
              <div className="relative">
                <select className="mt-1 block w-full appearance-none bg-transparent rounded-lg border border-gray-300 px-3 py-2 pr-10 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white [&::-webkit-appearance]:none [&::-moz-appearance]:none">
                  <option>User Activity</option>
                  <option>Revenue</option>
                  <option>System Performance</option>
                  <option>Security Audit</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                  <ChevronDownIcon className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Time Period
              </label>
              <div className="relative">
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="mt-1 block w-full appearance-none bg-transparent rounded-lg border border-gray-300 px-3 py-2 pr-10 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white [&::-webkit-appearance]:none [&::-moz-appearance]:none"
                >
                  <option value="last-7-days">Last 7 days</option>
                  <option value="last-30-days">Last 30 days</option>
                  <option value="last-90-days">Last 90 days</option>
                  <option value="last-year">Last year</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                  <ChevronDownIcon className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Format
              </label>
              <div className="relative">
                <select className="mt-1 block w-full appearance-none bg-transparent rounded-lg border border-gray-300 px-3 py-2 pr-10 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white [&::-webkit-appearance]:none [&::-moz-appearance]:none">
                  <option>PDF</option>
                  <option>Excel</option>
                  <option>CSV</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                  <ChevronDownIcon className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                </div>
              </div>
            </div>

            <div className="flex items-end">
              <button className="w-full rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                Generate Report
              </button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader title="Recent Reports" description="Previously generated reports" />
        <CardBody className="p-0">
          <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
             <table className="w-full text-base text-left border-collapse">
               <thead className="bg-gray-50 text-sm font-medium normal-case text-gray-900 border-b border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-4">Report Title</th>
                  <th className="px-6 py-4">Last Generated</th>
                  <th className="px-6 py-4">Size</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {paginatedReports.map((report, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-5">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">
                          {report.title}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {report.description}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      <div className="flex items-center">
                        <ClockIcon className="mr-2 h-4 w-4" />
                        {report.lastGenerated}
                      </div>
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {report.size}
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                          report.status === 'Ready'
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400'
                        }`}
                      >
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end space-x-2">
                        <button className="text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        {report.status === 'Ready' && (
                          <button className="text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400">
                            <ArrowDownTrayIcon className="h-4 w-4" />
                          </button>
                        )}
                      </div>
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

      {/* Scheduled Reports */}
      <Card>
        <CardHeader title="Scheduled Reports" description="Automatically generated reports" />
        <CardBody>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <DocumentChartBarIcon className="h-8 w-8 text-gray-400" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Weekly User Activity</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Generated every Monday at 9:00 AM</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/50 dark:text-green-400">
                  Active
                </span>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  •••
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <CalendarIcon className="h-8 w-8 text-gray-400" />
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Monthly Revenue Report</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Generated on the 1st of each month</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/50 dark:text-green-400">
                  Active
                </span>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  •••
                </button>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Report Analytics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Report Generation Trends" description="Monthly report creation over time" />
          <CardBody>
            <Chart
              type="line"
              data={[
                { name: 'Jan', reports: 12 },
                { name: 'Feb', reports: 19 },
                { name: 'Mar', reports: 15 },
                { name: 'Apr', reports: 25 },
                { name: 'May', reports: 22 },
                { name: 'Jun', reports: 30 },
              ]}
              dataKey="reports"
              height={250}
            />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Report Types Distribution" description="Breakdown by report category" />
          <CardBody>
            <Chart
              type="pie"
              data={[
                { name: 'User Activity', value: 40 },
                { name: 'Revenue', value: 30 },
                { name: 'System Performance', value: 20 },
                { name: 'Security', value: 10 },
              ]}
              dataKey="value"
              height={250}
            />
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
