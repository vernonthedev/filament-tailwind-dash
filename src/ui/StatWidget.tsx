import React from 'react';
import { Card, CardBody } from './Card';
import { ChartBarSquareIcon, CurrencyDollarIcon, UserIcon, UsersIcon } from '@heroicons/react/24/outline';

interface StatWidgetProps {
  label: string;
  value: string;
  description?: string;
  trend?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export const StatWidget: React.FC<StatWidgetProps> = ({
  label,
  value,
  description,
  trend,
  icon: Icon,
}) => {
  return (
    <Card>
      <CardBody>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {label}
            </p>
            <p className="mt-1 text-3xl font-bold text-gray-900 dark:text-white">
              {value}
            </p>
            {description && (
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {description}
              </p>
            )}
            {trend && (
              <p className="mt-2 text-sm font-medium text-green-600 dark:text-green-400">
                {trend}
              </p>
            )}
          </div>
          {Icon && (
            <div className="flex-shrink-0">
              <Icon className="h-8 w-8 text-gray-400 dark:text-gray-500" />
            </div>
          )}
        </div>
      </CardBody>
    </Card>
  );
};