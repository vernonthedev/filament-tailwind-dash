import React from 'react';
import { Card, CardBody } from './Card';

interface StatWidgetProps {
  label: string;
  value: string;
  description?: string;
  trend?: string;
}

export const StatWidget: React.FC<StatWidgetProps> = ({
  label,
  value,
  description,
  trend,
}) => {
  return (
    <Card>
      <CardBody>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
            {label}
          </span>
          {trend && (
            <span className="text-sm font-medium text-success-600 dark:text-success-400">
              {trend}
            </span>
          )}
        </div>
        <div className="mt-2 text-3xl font-semibold text-gray-900 dark:text-white">
          {value}
        </div>
        {description && (
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
      </CardBody>
    </Card>
  );
};