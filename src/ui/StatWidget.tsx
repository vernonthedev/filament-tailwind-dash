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
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.13em] text-muted dark:text-muted-dark">
          {label}
        </span>
        <div className="flex items-end justify-between gap-2">
          <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {value}
          </span>
          {trend && (
            <span className="text-[0.75rem] font-medium text-emerald-600 dark:text-emerald-400">
              {trend}
            </span>
          )}
        </div>
        {description && (
          <p className="text-[0.78rem] text-muted dark:text-muted-dark">
            {description}
          </p>
        )}
      </CardBody>
    </Card>
  );
};