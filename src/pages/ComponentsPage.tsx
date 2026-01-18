import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Pagination } from '../ui/Pagination';
import { StatWidget } from '../ui/StatWidget';
import { Chart } from '../ui/Chart';
import {
  ChartBarSquareIcon,
  CurrencyDollarIcon,
  UserIcon,
  UsersIcon,
  PencilIcon,
  TrashIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
} from '@heroicons/react/24/outline';

export const ComponentsPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [isBasicModalOpen, setIsBasicModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const tableData = [
    { name: 'John Doe', status: 'Active', role: 'Admin' },
    { name: 'Jane Smith', status: 'Inactive', role: 'User' },
    { name: 'Bob Johnson', status: 'Active', role: 'Editor' },
    { name: 'Alice Brown', status: 'Active', role: 'User' },
    { name: 'Charlie Wilson', status: 'Inactive', role: 'User' },
    { name: 'Diana Prince', status: 'Active', role: 'Admin' },
    { name: 'Eve Davis', status: 'Active', role: 'Editor' },
    { name: 'Frank Miller', status: 'Inactive', role: 'User' },
  ];

  const totalPages = Math.ceil(tableData.length / itemsPerPage);
  const paginatedData = tableData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-8">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          UI Components
        </h1>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          A showcase of available UI components in the design system.
        </p>
      </header>

      {/* Stats Widgets */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Stat Widgets</h2>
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
      </section>

      {/* Cards */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader title="Card Title" description="Card description" />
            <CardBody>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                This is a basic card component with header and body.
              </p>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                This is a card with only body content.
              </p>
            </CardBody>
          </Card>
        </div>
      </section>

      {/* Buttons */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Buttons</h2>
        <Card>
          <CardBody>
            <div className="space-y-4">
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Button Variants</h3>
                <div className="flex flex-wrap gap-4">
                  <button className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    Primary
                  </button>
                  <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-600 dark:hover:bg-gray-700">
                    Secondary
                  </button>
                  <button className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:bg-red-500 dark:hover:bg-red-400">
                    Danger
                  </button>
                  <button className="inline-flex items-center justify-center rounded-full bg-gray-600 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:bg-gray-500 dark:hover:bg-gray-400">
                    Gray
                  </button>
                </div>
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Button Sizes</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <button className="inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    Small
                  </button>
                  <button className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    Default
                  </button>
                  <button className="inline-flex items-center justify-center rounded-full bg-primary-600 px-8 py-4 text-base font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    Large
                  </button>
                </div>
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Button with Icons</h3>
                <div className="flex flex-wrap gap-4">
                  <button className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    <PlusIcon className="mr-2 h-4 w-4" />
                    Add Item
                  </button>
                  <button className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-600 dark:hover:bg-gray-700">
                    <PencilIcon className="mr-2 h-4 w-4" />
                    Edit
                  </button>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Forms */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Form Elements</h2>
        <Card>
          <CardBody>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Input Field
                  </label>
                  <input
                    type="text"
                    placeholder="Enter some text..."
                    className="block w-full rounded-lg border border-gray-300 bg-white py-2 px-3 text-sm placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Field
                  </label>
                  <select className="block w-full appearance-none bg-transparent rounded-lg border border-gray-300 bg-white py-2 pl-3 pr-10 text-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                    <option>Option 1</option>
                    <option>Option 2</option>
                    <option>Option 3</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Textarea
                </label>
                <textarea
                  placeholder="Enter longer text..."
                  rows={4}
                  className="block w-full rounded-lg border border-gray-300 bg-white py-2 px-3 text-sm placeholder-gray-500 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center">
                  <input
                    id="checkbox"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                  />
                  <label htmlFor="checkbox" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                    I agree to the terms and conditions
                  </label>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="flex items-center">
                    <input
                      id="radio1"
                      name="radio"
                      type="radio"
                      className="h-4 w-4 border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                    />
                    <label htmlFor="radio1" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                      Option 1
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      id="radio2"
                      name="radio"
                      type="radio"
                      className="h-4 w-4 border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                    />
                    <label htmlFor="radio2" className="ml-2 block text-sm text-gray-900 dark:text-gray-300">
                      Option 2
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Data Display */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Data Display</h2>
        <Card>
          <CardBody>
            <div className="space-y-6">
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Badges</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-800 dark:bg-gray-900/50 dark:text-gray-400">
                    Default
                  </span>
                  <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:bg-green-900/50 dark:text-green-400">
                    Success
                  </span>
                  <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400">
                    Warning
                  </span>
                  <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800 dark:bg-red-900/50 dark:text-red-400">
                    Danger
                  </span>
                </div>
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Table Example</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-base text-left border-collapse">
                    <thead className="bg-gray-50 text-sm font-medium normal-case text-gray-900 border-b border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700">
                      <tr>
                        <th className="px-6 py-4">Name</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {paginatedData.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                          <td className="px-6 py-5 font-medium text-gray-900 dark:text-white">{item.name}</td>
                          <td className="px-6 py-5">
                            <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                              item.status === 'Active'
                                ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400'
                                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-gray-600 dark:text-gray-300">{item.role}</td>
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
              </div>
            </div>
          </CardBody>
        </Card>
      </section>

      {/* Charts */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Charts</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Line Chart</h3>
            <Card>
              <CardBody>
                <Chart
                  type="line"
                  data={[
                    { name: 'Jan', value: 400 },
                    { name: 'Feb', value: 300 },
                    { name: 'Mar', value: 600 },
                    { name: 'Apr', value: 800 },
                    { name: 'May', value: 500 },
                  ]}
                  dataKey="value"
                  height={200}
                />
              </CardBody>
            </Card>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Bar Chart</h3>
            <Card>
              <CardBody>
                <Chart
                  type="bar"
                  data={[
                    { name: 'A', value: 2400 },
                    { name: 'B', value: 1398 },
                    { name: 'C', value: 9800 },
                    { name: 'D', value: 3908 },
                    { name: 'E', value: 4800 },
                  ]}
                  dataKey="value"
                  height={200}
                />
              </CardBody>
            </Card>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Area Chart</h3>
            <Card>
              <CardBody>
                <Chart
                  type="area"
                  data={[
                    { name: 'Jan', value: 4000 },
                    { name: 'Feb', value: 3000 },
                    { name: 'Mar', value: 2000 },
                    { name: 'Apr', value: 2780 },
                    { name: 'May', value: 1890 },
                  ]}
                  dataKey="value"
                  height={200}
                />
              </CardBody>
            </Card>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Pie Chart</h3>
            <Card>
              <CardBody>
                <Chart
                  type="pie"
                  data={[
                    { name: 'Desktop', value: 400 },
                    { name: 'Mobile', value: 300 },
                    { name: 'Tablet', value: 200 },
                    { name: 'Other', value: 100 },
                  ]}
                  dataKey="value"
                  height={200}
                />
              </CardBody>
            </Card>
          </div>
        </div>
      </section>

      {/* Alerts */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Alerts</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Success Alert</h3>
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-50 to-green-50 p-6 shadow-lg ring-1 ring-emerald-200/50 dark:from-emerald-900/20 dark:to-green-900/20 dark:ring-emerald-700/50">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/10 to-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-green-500 shadow-lg">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-emerald-800 dark:text-emerald-200">Success!</h4>
                  <p className="mt-1 text-sm text-emerald-700 dark:text-emerald-300">
                    Your changes have been saved successfully. All data is now up to date.
                  </p>
                </div>
                <button className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
                  <svg className="h-5 w-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Warning Alert</h3>
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-50 to-yellow-50 p-6 shadow-lg ring-1 ring-amber-200/50 dark:from-amber-900/20 dark:to-yellow-900/20 dark:ring-amber-700/50">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/10 to-yellow-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-yellow-500 shadow-lg">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-amber-800 dark:text-amber-200">Attention Required</h4>
                  <p className="mt-1 text-sm text-amber-700 dark:text-amber-300">
                    Please review your input before proceeding. Some fields may need correction.
                  </p>
                </div>
                <button className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
                  <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Error Alert</h3>
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-50 to-rose-50 p-6 shadow-lg ring-1 ring-red-200/50 dark:from-red-900/20 dark:to-rose-900/20 dark:ring-red-700/50">
              <div className="absolute inset-0 bg-gradient-to-r from-red-400/10 to-rose-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-400 to-rose-500 shadow-lg">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-red-800 dark:text-red-200">Something went wrong</h4>
                  <p className="mt-1 text-sm text-red-700 dark:text-red-300">
                    There was an error processing your request. Please try again or contact support.
                  </p>
                </div>
                <button className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
                  <svg className="h-5 w-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Info Alert</h3>
            <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-6 shadow-lg ring-1 ring-blue-200/50 dark:from-blue-900/20 dark:to-indigo-900/20 dark:ring-blue-700/50">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-indigo-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 shadow-lg">
                    <svg className="h-6 w-6 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-blue-800 dark:text-blue-200">Information</h4>
                  <p className="mt-1 text-sm text-blue-700 dark:text-blue-300">
                    This is an informational message with some helpful details for you.
                  </p>
                </div>
                <button className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity">
                  <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Modals</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Basic Modal</h3>
            <button
              onClick={() => setIsBasicModalOpen(true)}
              className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400"
            >
              Open Basic Modal
            </button>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Confirmation Modal</h3>
            <button
              onClick={() => setIsConfirmModalOpen(true)}
              className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:bg-red-500 dark:hover:bg-red-400"
            >
              Open Confirmation Modal
            </button>
          </div>
        </div>

        {/* Basic Modal */}
        {isBasicModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex min-h-screen items-center justify-center px-4 text-center">
              <div className="fixed inset-0 bg-gray-500/75 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={() => setIsBasicModalOpen(false)}></div>
              <div className="relative inline-block w-full max-w-lg transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all dark:bg-gray-800">
                <div className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-50 dark:bg-primary-900/50">
                      <svg className="h-5 w-5 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 3a.75.75 0 001.416.744L14.75 14.5l.041-.02a.75.75 0 011.063.852l-.708 3a.75.75 0 001.416.744L18 17.25l.041-.02a.75.75 0 011.063.852L18.396 21a.75.75 0 001.416-.744l-.708-3a.75.75 0 01.416-.744l3-.75a.75.75 0 00.416-1.28l-3-.75a.75.75 0 01-.416-.744l.708-3a.75.75 0 00-1.416-.744L16.5 9.25l-.041.02a.75.75 0 01-1.063-.852l.708-3a.75.75 0 00-1.416.744L13.5 7.5l-.041.02a.75.75 0 01-1.063-.852l.708-3a.75.75 0 00-1.416.744L11.25 5.25l-.041.02a.75.75 0 01-1.063-.852l.708-3a.75.75 0 00-1.416.744L9 7.5l-.041.02a.75.75 0 01-1.063-.852l.708-3a.75.75 0 00-1.416.744L7.5 9.25 6.957 9.33a.75.75 0 01-.832-.986l.708-3a.75.75 0 00-1.416-.744L3.75 7.5l-.041.02a.75.75 0 01-1.063-.852l.708-3a.75.75 0 00-1.416.744L2.25 9.25l-.041.02a.75.75 0 011.063.852l-.708 3a.75.75 0 001.416.744L5.25 14.5l.041-.02a.75.75 0 011.063.852l-.708 3a.75.75 0 001.416-.744L7.5 17.25l.041-.02a.75.75 0 011.063.852L7.855 21a.75.75 0 001.416-.744l.708-3a.75.75 0 01.416-.744l3-.75a.75.75 0 00.416-1.28l-3-.75a.75.75 0 01-.416-.744l.708-3a.75.75 0 00-1.416-.744L9.75 11.25z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white" id="modal-title">
                        Basic Modal
                      </h3>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        This is a basic modal dialog. You can put any content here.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end space-x-3 bg-gray-50 px-6 py-4 dark:bg-gray-700/50">
                  <button
                    type="button"
                    onClick={() => setIsBasicModalOpen(false)}
                    className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-600 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBasicModalOpen(false)}
                    className="rounded-full bg-primary-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600 dark:bg-primary-500 dark:hover:bg-primary-400"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation Modal */}
        {isConfirmModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex min-h-screen items-center justify-center px-4 text-center">
              <div className="fixed inset-0 bg-gray-500/75 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={() => setIsConfirmModalOpen(false)}></div>
              <div className="relative inline-block w-full max-w-lg transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all dark:bg-gray-800">
                <div className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-50 dark:bg-red-900/50">
                      <svg className="h-5 w-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white" id="modal-title">
                        Delete Item
                      </h3>
                      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                        Are you sure you want to delete this item? This action cannot be undone.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-end space-x-3 bg-gray-50 px-6 py-4 dark:bg-gray-700/50">
                  <button
                    type="button"
                    onClick={() => setIsConfirmModalOpen(false)}
                    className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-600 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsConfirmModalOpen(false)}
                    className="rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 dark:bg-red-500 dark:hover:bg-red-400"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};