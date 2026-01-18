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
    <Card className="h-full">
      <CardBody className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-[0.08em] text-muted dark:text-muted-dark">
          {label}
        </span>
        <div className="flex items-end justify-between gap-2">
          <span className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {value}
          </span>
          {trend && (
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {trend}
            </span>
          )}
        </div>
        {description && (
          <p className="text-xs text-muted dark:text-muted-dark">
            {description}
          </p>
        )}
      </CardBody>
    </Card>
  );
};