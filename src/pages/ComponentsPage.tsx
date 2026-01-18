import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Pagination } from '../ui/Pagination';
import { StatWidget } from '../ui/StatWidget';
import {
  Chart,
  Alert,
  Modal,
  Button,
  Table,
  Input,
  Form,
  FormField,
  FormActions,
  Container,
  Grid,
  Section
} from '../components';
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
                  <button className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:bg-primary-500 dark:hover:bg-primary-400">
                    <PlusIcon className="mr-2 h-4 w-4" />
                    Add Item
                  </button>
                  <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-gray-900 ring-1 ring-gray-300 hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:text-gray-100 dark:ring-gray-600 dark:hover:bg-gray-700">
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
      <Section title="Charts" description="Various chart types for data visualization">
        <Grid cols={2} gap="lg">
          <Card>
            <CardHeader title="Line Chart" description="Track trends over time" />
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
                height={250}
                colors={['#3b82f6']}
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Bar Chart" description="Compare values across categories" />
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
                height={250}
                colors={['#10b981']}
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Area Chart" description="Show cumulative data" />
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
                height={250}
                colors={['#f59e0b']}
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Pie Chart" description="Display proportions" />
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
                height={250}
                colors={['#3b82f6', '#10b981', '#f59e0b', '#ef4444']}
                showLegend
              />
            </CardBody>
          </Card>
        </Grid>
      </Section>

      {/* Alerts */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Alerts</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Success Alert</h3>
            <Alert type="success" message="Your changes have been saved successfully." />
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Warning Alert</h3>
            <Alert type="warning" message="Please review your input before proceeding." />
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Error Alert</h3>
            <Alert type="error" message="There was an error processing your request." />
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Info Alert</h3>
            <Alert type="info" message="This is an informational message." />
          </div>
        </div>
      </section>

      {/* Modals */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Modals</h2>
        <div className="space-y-4">
          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Basic Modal</h3>
            <Button onClick={() => setIsBasicModalOpen(true)}>
              Open Basic Modal
            </Button>
          </div>

          <div>
            <h3 className="text-md font-medium text-gray-900 dark:text-white mb-3">Confirmation Modal</h3>
            <Button variant="danger" onClick={() => setIsConfirmModalOpen(true)}>
              Open Confirmation Modal
            </Button>
          </div>
        </div>

        {/* Basic Modal */}
        <Modal
          isOpen={isBasicModalOpen}
          onClose={() => setIsBasicModalOpen(false)}
          title="Basic Modal"
        >
          <p className="text-gray-600 dark:text-gray-400">
            This is a basic modal dialog. You can put any content here.
          </p>
          <div className="mt-6 flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setIsBasicModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsBasicModalOpen(false)}>
              Confirm
            </Button>
          </div>
        </Modal>

        {/* Confirmation Modal */}
        <Modal
          isOpen={isConfirmModalOpen}
          onClose={() => setIsConfirmModalOpen(false)}
          title="Delete Item"
        >
          <p className="text-gray-600 dark:text-gray-400">
            Are you sure you want to delete this item? This action cannot be undone.
          </p>
          <div className="mt-6 flex justify-end space-x-3">
            <Button variant="secondary" onClick={() => setIsConfirmModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setIsConfirmModalOpen(false)}>
              Delete
            </Button>
          </div>
        </Modal>
      </section>

      {/* Forms */}
      <Section title="Forms" description="Form components and validation examples">
        <Grid cols={2} gap="lg">
          <Card>
            <CardHeader title="Basic Form" description="Simple form with validation" />
            <CardBody>
              <Form
                onSubmit={(values) => {
                  console.log('Form submitted:', values);
                  alert('Form submitted successfully!');
                }}
              >
                <FormField name="email" label="Email" required>
                  {({ value, onChange, onBlur }) => (
                    <Input
                      type="email"
                      value={value || ''}
                      onChange={(e) => onChange(e.target.value)}
                      onBlur={onBlur}
                      placeholder="Enter your email"
                    />
                  )}
                </FormField>

                <FormField name="name" label="Full Name" required>
                  {({ value, onChange, onBlur }) => (
                    <Input
                      value={value || ''}
                      onChange={(e) => onChange(e.target.value)}
                      onBlur={onBlur}
                      placeholder="Enter your full name"
                    />
                  )}
                </FormField>

                <FormField name="message" label="Message">
                  {({ value, onChange, onBlur }) => (
                    <textarea
                      value={value || ''}
                      onChange={(e) => onChange(e.target.value)}
                      onBlur={onBlur}
                      rows={3}
                      className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                      placeholder="Enter your message"
                    />
                  )}
                </FormField>

                <FormActions>
                  <Button type="submit">Submit Form</Button>
                </FormActions>
              </Form>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Form Fields" description="Different input types" />
            <CardBody className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Text Input</h4>
                <Input placeholder="Enter text..." />
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Email Input</h4>
                <Input type="email" placeholder="Enter email..." />
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Password Input</h4>
                <Input type="password" placeholder="Enter password..." />
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Select Input</h4>
                <select className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                  <option value="">Select an option</option>
                  <option value="option1">Option 1</option>
                  <option value="option2">Option 2</option>
                  <option value="option3">Option 3</option>
                </select>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Checkbox</h4>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                  />
                  <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">Accept terms and conditions</span>
                </label>
              </div>
            </CardBody>
          </Card>
        </Grid>
      </Section>

      {/* Tables */}
      <Section title="Tables" description="Data tables with sorting and pagination">
        <Card>
          <CardHeader title="Data Table" description="Responsive table with sample data" />
          <CardBody className="p-0">
            <Table
              data={[
                { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
                { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Active' },
                { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
                { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Editor', status: 'Active' },
                { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', role: 'User', status: 'Pending' },
              ]}
              columns={[
                { key: 'name', header: 'Name', className: 'font-semibold' },
                { key: 'email', header: 'Email' },
                { key: 'role', header: 'Role' },
                {
                  key: 'status',
                  header: 'Status',
                  render: (value) => (
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      value === 'Active'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-400'
                        : value === 'Inactive'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-400'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400'
                    }`}>
                      {value}
                    </span>
                  )
                },
              ]}
              striped
              hoverable
            />
            <Pagination
              currentPage={1}
              totalPages={3}
              onPageChange={() => {}}
            />
          </CardBody>
        </Card>
      </Section>

      {/* Layout Components */}
      <Section title="Layout Components" description="Reusable layout utilities">
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Grid System</h3>
            <Grid cols={3} gap="md" className="mb-6">
              <div className="p-4 bg-blue-50 rounded-lg text-center dark:bg-blue-900/20">
                <p className="text-blue-800 dark:text-blue-200">Grid Item 1</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg text-center dark:bg-green-900/20">
                <p className="text-green-800 dark:text-green-200">Grid Item 2</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg text-center dark:bg-purple-900/20">
                <p className="text-purple-800 dark:text-purple-200">Grid Item 3</p>
              </div>
            </Grid>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Container Sizes</h3>
            <div className="space-y-4">
              <Container size="sm" className="bg-gray-100 p-4 rounded-lg dark:bg-gray-800">
                <p className="text-center text-gray-700 dark:text-gray-300">Small Container (max-w-2xl)</p>
              </Container>
              <Container size="lg" className="bg-blue-100 p-4 rounded-lg dark:bg-blue-900/20">
                <p className="text-center text-blue-800 dark:text-blue-200">Large Container (max-w-6xl)</p>
              </Container>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};