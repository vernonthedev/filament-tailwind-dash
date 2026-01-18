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
                  <button className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    Primary
                  </button>
                  <button className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-600 dark:hover:bg-gray-700">
                    Secondary
                  </button>
                  <button className="inline-flex items-center justify-center rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:bg-red-500 dark:hover:bg-red-400">
                    Danger
                  </button>
                  <button className="inline-flex items-center justify-center rounded-lg bg-gray-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 dark:bg-gray-500 dark:hover:bg-gray-400">
                    Gray
                  </button>
                </div>
              </div>
              <div>
                <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Button Sizes</h3>
                <div className="flex flex-wrap items-center gap-4">
                  <button className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-2.5 py-1.5 text-xs font-medium text-white shadow-sm transition-colors hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    Small
                  </button>
                  <button className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    Default
                  </button>
                  <button className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-6 py-3 text-base font-medium text-white shadow-sm transition-colors hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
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
    </div>
  );
};