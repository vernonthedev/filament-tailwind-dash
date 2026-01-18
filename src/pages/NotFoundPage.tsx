import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardBody } from '../ui/Card';
import { HomeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* 404 Illustration */}
        <div className="mx-auto h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center dark:bg-primary-900">
          <span className="text-4xl font-bold text-primary-600 dark:text-primary-400">404</span>
        </div>

        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Page not found
          </h1>
          <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
            Sorry, we couldn't find the page you're looking for.
          </p>
        </div>

        <Card>
          <CardBody>
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
              </p>

              <div className="flex flex-col space-y-3 sm:flex-row sm:space-y-0 sm:space-x-3 sm:justify-center">
                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400"
                >
                  <HomeIcon className="mr-2 h-4 w-4" />
                  Go to Dashboard
                </Link>

                <button
                  onClick={() => window.history.back()}
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-600 dark:hover:bg-gray-700"
                >
                  <ArrowLeftIcon className="mr-2 h-4 w-4" />
                  Go Back
                </button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                If you believe this is an error, please{' '}
                <Link to="/contact" className="text-primary-600 hover:text-primary-500 dark:text-primary-500 dark:hover:text-primary-400">
                  contact support
                </Link>
                .
              </p>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};