import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Pagination } from '../ui/Pagination';
import { BellIcon, CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, XCircleIcon } from '@heroicons/react/24/outline';

const notificationsData = [
  {
    id: 1,
    title: 'New user registered',
    message: 'Alice Johnson has joined the platform and completed the verification process.',
    time: '2 minutes ago',
    type: 'success',
    unread: true,
    category: 'User Management'
  },
  {
    id: 2,
    title: 'System update completed',
    message: 'Scheduled maintenance has been completed successfully. All systems are operational.',
    time: '1 hour ago',
    type: 'info',
    unread: true,
    category: 'System'
  },
  {
    id: 3,
    title: 'Payment received',
    message: '$299.00 payment received from John Doe for Premium subscription.',
    time: '3 hours ago',
    type: 'success',
    unread: false,
    category: 'Billing'
  },
  {
    id: 4,
    title: 'Security alert',
    message: 'Multiple failed login attempts detected from IP 192.168.1.100.',
    time: '5 hours ago',
    type: 'warning',
    unread: true,
    category: 'Security'
  },
  {
    id: 5,
    title: 'Server overload',
    message: 'Server CPU usage exceeded 90% for more than 10 minutes.',
    time: '1 day ago',
    type: 'error',
    unread: false,
    category: 'System'
  },
  {
    id: 6,
    title: 'Database backup completed',
    message: 'Automated database backup has been completed successfully.',
    time: '1 day ago',
    type: 'success',
    unread: false,
    category: 'System'
  },
  {
    id: 7,
    title: 'New feature released',
    message: 'Advanced analytics dashboard is now available to all premium users.',
    time: '2 days ago',
    type: 'info',
    unread: false,
    category: 'Product'
  },
  {
    id: 8,
    title: 'Account suspended',
    message: 'User account for bob.smith@example.com has been temporarily suspended.',
    time: '3 days ago',
    type: 'warning',
    unread: false,
    category: 'User Management'
  },
  {
    id: 9,
    title: 'API rate limit exceeded',
    message: 'Application exceeded API rate limit 5 times in the last hour.',
    time: '3 days ago',
    type: 'error',
    unread: false,
    category: 'API'
  },
  {
    id: 10,
    title: 'Monthly report generated',
    message: 'Monthly usage report for January 2026 has been generated and sent to administrators.',
    time: '4 days ago',
    type: 'info',
    unread: false,
    category: 'Reports'
  },
  {
    id: 11,
    title: 'Subscription renewed',
    message: 'Annual subscription for acme.corp@example.com has been automatically renewed.',
    time: '5 days ago',
    type: 'success',
    unread: false,
    category: 'Billing'
  },
  {
    id: 12,
    title: 'Certificate expiring soon',
    message: 'SSL certificate for api.example.com will expire in 30 days.',
    time: '1 week ago',
    type: 'warning',
    unread: false,
    category: 'Security'
  }
];

export const NotificationsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const itemsPerPage = 10;

  const categories = ['All', ...Array.from(new Set(notificationsData.map(n => n.category)))];

  const filteredNotifications = selectedCategory === 'All'
    ? notificationsData
    : notificationsData.filter(n => n.category === selectedCategory);

  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage);
  const paginatedNotifications = filteredNotifications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircleIcon className="h-6 w-6 text-green-500" />;
      case 'warning':
        return <ExclamationTriangleIcon className="h-6 w-6 text-yellow-500" />;
      case 'error':
        return <XCircleIcon className="h-6 w-6 text-red-500" />;
      case 'info':
      default:
        return <InformationCircleIcon className="h-6 w-6 text-blue-500" />;
    }
  };

  const markAsRead = (id: number) => {
    // In a real app, this would update the backend
    console.log('Mark as read:', id);
  };

  const markAllAsRead = () => {
    // In a real app, this would update the backend
    console.log('Mark all as read');
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
            Stay updated with the latest activities and alerts.
          </p>
        </div>
        <button
          onClick={markAllAsRead}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          Mark all as read
        </button>
      </header>

      {/* Filters */}
      <Card>
        <CardBody>
          <div className="flex flex-wrap gap-4">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Category
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md dark:bg-gray-800 dark:border-gray-600 dark:text-white"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Notifications List */}
      <Card>
        <CardHeader title={`${filteredNotifications.length} Notifications`} />
        <CardBody className="p-0">
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {paginatedNotifications.length === 0 ? (
              <div className="p-8 text-center">
                <BellIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No notifications</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  You're all caught up! No new notifications at the moment.
                </p>
              </div>
            ) : (
              paginatedNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                    notification.unread ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {getIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                          {notification.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                            {notification.category}
                          </span>
                          {notification.unread && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="text-xs text-primary-600 hover:text-primary-500 dark:text-primary-400"
                            >
                              Mark as read
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
                        {notification.message}
                      </p>
                      <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                        {notification.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {paginatedNotifications.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </CardBody>
      </Card>
    </div>
  );
};