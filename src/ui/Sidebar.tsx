import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  ChartBarSquareIcon,
  Cog6ToothIcon,
  DocumentChartBarIcon,
  HomeIcon,
  UsersIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  CubeIcon,
  DocumentTextIcon,
  LockClosedIcon,
  ArrowRightOnRectangleIcon,
  UserPlusIcon,
  ExclamationTriangleIcon,
  BellIcon,
  UserGroupIcon,
  DocumentPlusIcon,
  ChartPieIcon,
  TableCellsIcon,
  ShieldCheckIcon,
  AdjustmentsHorizontalIcon,
  SparklesIcon as WelcomeIcon,
  BookOpenIcon,
} from '@heroicons/react/24/outline';
import { Badge, Logo } from '../components';

const navItems = [
  { label: 'Welcome', icon: WelcomeIcon, path: '/welcome', badge: null, children: null },
  { label: 'Documentation', icon: BookOpenIcon, path: '/docs', badge: null, children: null },
  {
    label: 'Authentication',
    icon: LockClosedIcon,
    path: '/auth',
    badge: null,
    children: [
      { label: 'Sign In', path: '/login', icon: ArrowRightOnRectangleIcon, badge: null },
      { label: 'Sign Up', path: '/register', icon: UserPlusIcon, badge: null },
    ]
  },
  { label: 'Dashboard', icon: HomeIcon, path: '/', badge: null, children: null },
  {
    label: 'Users',
    icon: UsersIcon,
    path: '/users',
    badge: null,
    children: [
      { label: 'All Users', path: '/users', icon: UsersIcon },
      { label: 'Create User', path: '/users/create', icon: UserPlusIcon },
      { label: 'User Roles', path: '/users/roles', icon: UserGroupIcon },
    ]
  },
  {
    label: 'Reports',
    icon: DocumentChartBarIcon,
    path: '/reports',
    badge: null,
    children: [
      { label: 'All Reports', path: '/reports', icon: DocumentChartBarIcon },
      { label: 'Generate Report', path: '/reports/generate', icon: DocumentPlusIcon },
    ]
  },
  {
    label: 'Analytics',
    icon: ChartBarSquareIcon,
    path: '/analytics',
    badge: null,
    children: [
      { label: 'Overview', path: '/analytics', icon: ChartBarSquareIcon },
      { label: 'Traffic Analysis', path: '/analytics/traffic', icon: ChartPieIcon },
      { label: 'User Behavior', path: '/analytics/behavior', icon: AdjustmentsHorizontalIcon },
    ]
  },
  {
    label: 'Components',
    icon: CubeIcon,
    path: '/components',
    badge: null,
    children: [
      { label: 'UI Elements', path: '/components', icon: CubeIcon },
      { label: 'Forms', path: '/components/forms', icon: DocumentTextIcon },
      { label: 'Tables', path: '/components/tables', icon: TableCellsIcon },
    ]
  },
  { label: 'Logs', icon: DocumentTextIcon, path: '/logs', badge: '12', children: null },
  { label: 'Notifications', icon: BellIcon, path: '/notifications', badge: '3', children: null },
  { label: 'Settings', icon: Cog6ToothIcon, path: '/settings', badge: null, children: null },
];

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set(['Authentication', 'Users', 'Reports', 'Analytics', 'Components']));
  return (
    <aside
      className={`
        hidden
        border-r border-gray-200 bg-white
        dark:border-gray-700 dark:bg-gray-800
        md:flex md:flex-col md:sticky md:top-0 md:h-screen md:overflow-y-auto transition-all duration-300 ease-in-out overflow-visible
        ${isCollapsed ? 'md:w-20' : 'md:w-80'}
      `}
    >
      {/* Brand */}
      <div className={`flex h-16 items-center border-b border-gray-200 px-4 dark:border-gray-700 ${isCollapsed ? 'justify-center' : ''}`}>
        <div className={`flex items-center gap-3 ${isCollapsed ? 'gap-0' : ''}`}>
          <Logo
            size="md"
            showText={!isCollapsed}
            className={isCollapsed ? 'justify-center' : ''}
          />
        </div>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="ml-auto p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRightIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          ) : (
            <ChevronLeftIcon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          )}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-visible p-2 text-sm">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isExpanded = expandedItems.has(item.label);
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.label}>
              {/* Parent Item */}
              <div className="relative group">
                {hasChildren ? (
                  <button
                    onClick={() => {
                      const newExpanded = new Set(expandedItems);
                      if (isExpanded) {
                        newExpanded.delete(item.label);
                      } else {
                        newExpanded.add(item.label);
                      }
                      setExpandedItems(newExpanded);
                    }}
                    className={`flex w-full items-center ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3'} rounded-lg py-2 text-left text-sm font-medium transition-colors ${
                      isExpanded
                        ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400'
                        : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <Icon className="h-6 w-6" />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <Badge variant="danger" size="sm" className="ml-2">
                            {item.badge}
                          </Badge>
                        )}
                        <ChevronDownIcon className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </>
                    )}
                  </button>
                ) : (
                  <NavLink
                    to={item.path}
                    className={({ isActive }) => [
                      `flex w-full items-center ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-3'} rounded-lg py-2 text-left text-sm font-medium transition-colors`,
                      isActive
                        ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400'
                        : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700',
                    ].join(' ')}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <Icon className="h-6 w-6" />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1">{item.label}</span>
                        {item.badge && (
                          <Badge variant="danger" size="sm" className="ml-2">
                            {item.badge}
                          </Badge>
                        )}
                      </>
                    )}
                  </NavLink>
                )}

                {isCollapsed && (
                  <div className="absolute left-full ml-3 top-1/2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-[9999] transform -translate-y-1/2">
                    {item.label}
                    {item.badge && <Badge variant="danger" size="sm" className="ml-1">{item.badge}</Badge>}
                  </div>
                )}
              </div>

              {/* Child Items */}
              {hasChildren && isExpanded && !isCollapsed && (
                <div className="ml-6 mt-1 space-y-1">
                  {item.children.map((child) => {
                    const ChildIcon = child.icon;
                    return (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        className={({ isActive }) => [
                          'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                          isActive
                            ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/50 dark:text-primary-400'
                            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-300',
                        ].join(' ')}
                      >
                        <ChildIcon className="h-4 w-4" />
                        <span>{child.label}</span>
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* User footer */}
      <div className={`border-t border-gray-200 p-3 dark:border-gray-700 ${isCollapsed ? 'flex justify-center' : ''}`}>
        <div className={`flex items-center ${isCollapsed ? 'flex-col gap-2' : 'gap-3'}`}>
          <img
            className="h-9 w-9 rounded-full"
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=cartoon-admin"
            alt="John Admin"
          />
          {!isCollapsed && (
            <div className="flex flex-col">
              <p className="font-semibold text-gray-900 dark:text-white">
                John Admin
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Administrator
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};