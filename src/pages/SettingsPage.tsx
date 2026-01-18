import React from 'react';
import { Card, CardBody } from '../ui/Card';

export const SettingsPage: React.FC = () => {
  return (
    <>
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Settings
        </h1>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Profile</h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            This information will be displayed publicly so be careful what you share.
          </p>
        </div>
        <div className="lg:col-span-3">
          <Card>
            <CardBody>
              <form className="space-y-6">
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                    Username
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      id="username"
                      defaultValue="janedoe"
                      className="block w-full rounded-lg border-gray-300 bg-white shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="about" className="block text-sm font-medium text-gray-700 dark:text-gray-200">
                    About
                  </label>
                  <div className="mt-1">
                    <textarea
                      id="about"
                      rows={3}
                      className="block w-full rounded-lg border-gray-300 bg-white shadow-sm focus:border-primary-500 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 sm:text-sm"
                      defaultValue="I'm a web developer and coffee enthusiast."
                    />
                  </div>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Brief description for your profile.
                  </p>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400"
                  >
                    Save
                  </button>
                </div>
              </form>
            </CardBody>
          </Card>
        </div>
      </div>
    </>
  );
};
