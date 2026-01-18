import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Pagination } from '../ui/Pagination';

export const LogsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const logs = [
    { id: 1, timestamp: '2026-01-18 14:30:25', level: 'INFO', message: 'User login successful', user: 'john@example.com' },
    { id: 2, timestamp: '2026-01-18 14:28:15', level: 'WARN', message: 'Failed login attempt', user: 'unknown' },
    { id: 3, timestamp: '2026-01-18 14:25:42', level: 'ERROR', message: 'Database connection timeout', user: 'system' },
    { id: 4, timestamp: '2026-01-18 14:20:10', level: 'INFO', message: 'User profile updated', user: 'jane@example.com' },
    { id: 5, timestamp: '2026-01-18 14:15:33', level: 'DEBUG', message: 'Cache cleared', user: 'system' },
    { id: 6, timestamp: '2026-01-18 14:10:45', level: 'INFO', message: 'User logout', user: 'bob@example.com' },
    { id: 7, timestamp: '2026-01-18 14:05:22', level: 'WARN', message: 'High memory usage', user: 'system' },
    { id: 8, timestamp: '2026-01-18 14:00:18', level: 'INFO', message: 'Backup completed', user: 'system' },
    { id: 9, timestamp: '2026-01-18 13:55:30', level: 'ERROR', message: 'API rate limit exceeded', user: 'api' },
    { id: 10, timestamp: '2026-01-18 13:50:12', level: 'INFO', message: 'New user registered', user: 'alice@example.com' },
  ];

  const totalPages = Math.ceil(logs.length / itemsPerPage);
  const paginatedLogs = logs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          System Logs
        </h1>
        <button
          className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400"
        >
          Export Logs
        </button>
      </header>

      <Card>
        <CardBody className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-base text-left border-collapse">
              <thead className="bg-gray-50 text-sm font-medium normal-case text-gray-900 border-b border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700">
                <tr>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4">Level</th>
                  <th className="px-6 py-4">Message</th>
                  <th className="px-6 py-4">User</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {paginatedLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {log.timestamp}
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                          log.level === 'ERROR' ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400' :
                          log.level === 'WARN' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400' :
                          log.level === 'INFO' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-400' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-900/50 dark:text-gray-400'
                        }`}
                      >
                        {log.level}
                      </span>
                    </td>
                    <td className="px-6 py-5 font-medium text-gray-900 dark:text-white">
                      {log.message}
                    </td>
                    <td className="px-6 py-5 text-gray-600 dark:text-gray-300">
                      {log.user}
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
    </>
  );
};