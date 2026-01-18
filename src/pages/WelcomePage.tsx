import React from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import {
  ChartBarSquareIcon,
  UsersIcon,
  DocumentChartBarIcon,
  CubeIcon,
  ArrowRightIcon,
  SparklesIcon,
  ShieldCheckIcon,
  RocketLaunchIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import {
  Button,
  Alert,
  Badge,
  Chart,
  Table,
  Grid,
  Section
} from '../components';

export const WelcomePage: React.FC = () => {
  const features = [
    {
      icon: ChartBarSquareIcon,
      title: 'Analytics Dashboard',
      description: 'Comprehensive analytics and reporting tools to track your application performance.',
      link: '/analytics'
    },
    {
      icon: UsersIcon,
      title: 'User Management',
      description: 'Manage users, roles, and permissions with an intuitive interface.',
      link: '/users'
    },
    {
      icon: DocumentChartBarIcon,
      title: 'Reports & Insights',
      description: 'Generate detailed reports and gain valuable insights from your data.',
      link: '/reports'
    },
    {
      icon: CubeIcon,
      title: 'UI Components',
      description: 'Explore and test various UI components and design elements.',
      link: '/components'
    }
  ];

  const quickActions = [
    { title: 'View Dashboard', description: 'Go to main dashboard', link: '/', icon: ChartBarSquareIcon },
    { title: 'Manage Users', description: 'Add or edit users', link: '/users', icon: UsersIcon },
    { title: 'Generate Report', description: 'Create new reports', link: '/reports', icon: DocumentChartBarIcon },
    { title: 'System Logs', description: 'Check system activity', link: '/logs', icon: ShieldCheckIcon }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full blur-xl opacity-30"></div>
            <div className="relative bg-gradient-to-r from-primary-500 to-primary-600 p-6 rounded-full">
              <SparklesIcon className="h-16 w-16 text-white" />
            </div>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Welcome to Filament Dashboard
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
          A powerful admin panel built with modern web technologies. Manage your application data,
          monitor performance, and streamline your workflow with our comprehensive dashboard solution.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-full hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Get Started
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
          <Link
            to="/docs"
            className="inline-flex items-center px-6 py-3 bg-white text-gray-900 font-semibold rounded-full border border-gray-300 hover:bg-gray-50 transition-colors dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700"
          >
            View Documentation
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardBody className="text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary-50 rounded-full dark:bg-primary-900/20">
                      <Icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {feature.description}
                  </p>
                  <Link
                    to={feature.link}
                    className="inline-flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 text-sm font-medium"
                  >
                    Learn more
                    <ArrowRightIcon className="ml-1 h-4 w-4" />
                  </Link>
                </CardBody>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader title="Quick Actions" />
        <CardBody>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Link
                  key={index}
                  to={action.link}
                  className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:hover:bg-gray-700"
                >
                  <div className="flex-shrink-0">
                    <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {action.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {action.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardBody className="text-center">
            <div className="flex justify-center mb-4">
              <RocketLaunchIcon className="h-12 w-12 text-green-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">99.9%</h3>
            <p className="text-gray-600 dark:text-gray-300">Uptime</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="flex justify-center mb-4">
              <UsersIcon className="h-12 w-12 text-blue-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">1,234</h3>
            <p className="text-gray-600 dark:text-gray-300">Active Users</p>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="text-center">
            <div className="flex justify-center mb-4">
              <ChartBarSquareIcon className="h-12 w-12 text-purple-500" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">$12,430</h3>
            <p className="text-gray-600 dark:text-gray-300">Revenue</p>
          </CardBody>
        </Card>
      </div>

      {/* Component Showcase */}
      <Section title="Component Showcase" description="See our reusable components in action">
        <div className="space-y-8">
          <Grid cols={3} gap="md">
            <Card>
              <CardBody>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Buttons</h4>
                    <div className="flex gap-2">
                      <Button size="sm">Small</Button>
                      <Button>Default</Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Badges</h4>
                    <div className="flex gap-2">
                      <Badge variant="success">Active</Badge>
                      <Badge variant="warning">Pending</Badge>
                      <Badge variant="danger">12</Badge>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Alerts</h4>
                <Alert type="success" message="Operation completed successfully!" />
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Chart Preview</h4>
                <Chart
                  type="bar"
                  data={[
                    { name: 'Jan', value: 400 },
                    { name: 'Feb', value: 300 },
                    { name: 'Mar', value: 200 },
                  ]}
                  dataKey="value"
                  height={120}
                />
              </CardBody>
            </Card>
          </Grid>

          <Card>
            <CardHeader title="Data Table Example" />
            <CardBody className="p-0">
              <Table
                data={[
                  { name: 'John Admin', role: 'Administrator', status: 'Active' },
                  { name: 'Jane Editor', role: 'Editor', status: 'Active' },
                  { name: 'Bob User', role: 'User', status: 'Inactive' },
                ]}
                columns={[
                  { key: 'name', header: 'Name' },
                  { key: 'role', header: 'Role' },
                  { key: 'status', header: 'Status', render: (value: any) => (
                    <Badge variant={value === 'Active' ? 'success' : 'secondary'}>
                      {value}
                    </Badge>
                  )}
                ]}
              />
            </CardBody>
          </Card>
        </div>
      </Section>
    </div>
  );
};