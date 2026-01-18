import React, { useState } from 'react';
import { Card, CardBody, CardHeader } from '../ui/Card';
import {
  BookOpenIcon,
  CodeBracketIcon,
  ChartBarSquareIcon,
  UsersIcon,
  DocumentChartBarIcon,
  CubeIcon,
  DocumentTextIcon,
  BellIcon,
  Cog6ToothIcon,
  ChevronDownIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

interface DocSection {
  id: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  content: React.ReactNode;
}

export const DocumentationPage: React.FC = () => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['getting-started']));

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const docSections: DocSection[] = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: BookOpenIcon,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Welcome to Filament Dashboard</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Filament is a modern admin panel built with React, TypeScript, and Tailwind CSS.
              This documentation will help you understand how to use all the features available in your dashboard.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Quick Start</h4>
            <ol className="list-decimal list-inside space-y-1 text-gray-600 dark:text-gray-300">
              <li>Navigate through the sidebar to explore different sections</li>
              <li>Check the Analytics page for performance insights</li>
              <li>Manage users in the Users section</li>
              <li>Generate reports in the Reports section</li>
              <li>Customize settings in the Settings page</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      id: 'navigation',
      title: 'Navigation & Layout',
      icon: CodeBracketIcon,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Sidebar Navigation</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              The sidebar contains all main sections of the dashboard. Some items have expandable sub-sections.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Main Sections:</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li><strong>Dashboard:</strong> Main overview and key metrics</li>
                  <li><strong>Users:</strong> User management with sub-sections</li>
                  <li><strong>Reports:</strong> Report generation and management</li>
                  <li><strong>Analytics:</strong> Data analysis and insights</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">Additional Features:</h4>
                <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-300">
                  <li><strong>Components:</strong> UI component library</li>
                  <li><strong>Logs:</strong> System activity logs</li>
                  <li><strong>Notifications:</strong> System notifications</li>
                  <li><strong>Settings:</strong> Application preferences</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Responsive Design</h4>
            <p className="text-gray-600 dark:text-gray-300">
              The dashboard is fully responsive and works on all screen sizes. On mobile devices,
              the sidebar collapses automatically for better usability.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'features',
      title: 'Core Features',
      icon: ChartBarSquareIcon,
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <ChartBarSquareIcon className="h-6 w-6 text-primary-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Analytics Dashboard</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Comprehensive analytics with charts, graphs, and performance metrics.
                    Track user engagement, revenue, and system performance.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <UsersIcon className="h-6 w-6 text-primary-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">User Management</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Complete user management system with roles, permissions,
                    and user lifecycle management.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <DocumentChartBarIcon className="h-6 w-6 text-primary-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Reports & Export</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Generate detailed reports and export data in various formats.
                    Schedule automated report generation.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CubeIcon className="h-6 w-6 text-primary-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">UI Components</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Extensive library of reusable UI components including forms,
                    tables, charts, and interactive elements.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <DocumentTextIcon className="h-6 w-6 text-primary-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">System Logs</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Comprehensive logging system to track system events,
                    errors, and user activities.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <BellIcon className="h-6 w-6 text-primary-600 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Notifications</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Real-time notification system for important events,
                    alerts, and system updates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'components',
      title: 'UI Components',
      icon: CubeIcon,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Available Components</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Buttons</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Various button styles and sizes</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Forms</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Input fields, selects, checkboxes</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Tables</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Data tables with pagination</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Charts</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Various chart types and graphs</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Alerts</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Success, error, warning messages</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg dark:bg-gray-800">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Modals</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">Dialog boxes and popups</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'api',
      title: 'API & Integration',
      icon: CodeBracketIcon,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">API Endpoints</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              The dashboard provides RESTful API endpoints for all major operations.
            </p>

            <div className="space-y-3">
              <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800">
                <code className="text-sm text-primary-600 dark:text-primary-400">
                  GET /api/users - Retrieve users list<br/>
                  POST /api/users - Create new user<br/>
                  PUT /api/users/:id - Update user<br/>
                  DELETE /api/users/:id - Delete user
                </code>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800">
                <code className="text-sm text-primary-600 dark:text-primary-400">
                  GET /api/analytics - Get analytics data<br/>
                  GET /api/reports - List available reports<br/>
                  POST /api/reports/generate - Generate report
                </code>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Authentication</h4>
            <p className="text-gray-600 dark:text-gray-300">
              All API endpoints require authentication via JWT tokens or API keys.
              Include the authorization header in your requests.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'settings',
      title: 'Settings & Customization',
      icon: Cog6ToothIcon,
      content: (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Dashboard Preferences</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Theme Settings</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Choose between light and dark themes, or set automatic theme switching.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Language & Localization</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Change the dashboard language and date/time formats.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Notification Preferences</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Configure which notifications you want to receive and how.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Documentation
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Complete guide to using the Filament Dashboard
        </p>
      </header>

      <div className="space-y-4">
        {docSections.map((section) => {
          const Icon = section.icon;
          const isExpanded = expandedSections.has(section.id);

          return (
            <Card key={section.id}>
              <CardHeader>
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex items-center justify-between w-full text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="h-6 w-6 text-primary-600" />
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {section.title}
                    </h2>
                  </div>
                  {isExpanded ? (
                    <ChevronDownIcon className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronRightIcon className="h-5 w-5 text-gray-500" />
                  )}
                </button>
              </CardHeader>

              {isExpanded && (
                <CardBody>
                  {section.content}
                </CardBody>
              )}
            </Card>
          );
        })}
      </div>

      {/* Quick Links */}
      <Card>
        <CardHeader title="Quick Links" />
        <CardBody>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="#getting-started"
              className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <BookOpenIcon className="h-5 w-5 text-primary-600 mr-3" />
              <span className="text-sm font-medium">Getting Started</span>
            </a>

            <a
              href="#features"
              className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <ChartBarSquareIcon className="h-5 w-5 text-primary-600 mr-3" />
              <span className="text-sm font-medium">Features</span>
            </a>

            <a
              href="#components"
              className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <CubeIcon className="h-5 w-5 text-primary-600 mr-3" />
              <span className="text-sm font-medium">Components</span>
            </a>

            <a
              href="#api"
              className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <CodeBracketIcon className="h-5 w-5 text-primary-600 mr-3" />
              <span className="text-sm font-medium">API</span>
            </a>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};