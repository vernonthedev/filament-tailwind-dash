import React from 'react';
import { cn } from '../../utils/cn';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (value: any, item: T) => React.ReactNode;
  className?: string;
  sortable?: boolean;
}

export interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  className?: string;
  emptyMessage?: string;
  striped?: boolean;
  hoverable?: boolean;
  bordered?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const Table = <T extends Record<string, any>>({
  data,
  columns,
  className,
  emptyMessage = 'No data available',
  striped = false,
  hoverable = true,
  bordered = false,
  size = 'md',
}: TableProps<T>) => {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const cellPadding = {
    sm: 'px-3 py-2',
    md: 'px-6 py-4',
    lg: 'px-8 py-6',
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className={cn('w-full text-left border-collapse', sizeClasses[size])}>
        <thead className="bg-gray-50 text-sm font-medium normal-case text-gray-900 border-b border-gray-300 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700">
          <tr>
            {columns.map((column, index) => (
              <th
                key={index}
                className={cn('font-semibold', cellPadding[size], column.className)}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((item, rowIndex) => (
            <tr
              key={rowIndex}
              className={cn(
                hoverable && 'hover:bg-gray-50 dark:hover:bg-gray-800/50',
                striped && rowIndex % 2 === 1 && 'bg-gray-50/50 dark:bg-gray-800/30',
                bordered && 'border-b border-gray-200 dark:border-gray-700'
              )}
            >
              {columns.map((column, colIndex) => {
                const value = column.key in item ? item[column.key as keyof T] : null;
                const content = column.render ? column.render(value, item) : value;

                return (
                  <td
                    key={colIndex}
                    className={cn(
                      'font-medium text-gray-900 dark:text-white',
                      cellPadding[size],
                      column.className
                    )}
                  >
                    {content}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export { Table };