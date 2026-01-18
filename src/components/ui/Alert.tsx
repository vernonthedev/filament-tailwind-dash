import React from 'react';
import { CheckCircleIcon, ExclamationTriangleIcon, XCircleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';
import { cn } from '../../utils/cn';

export type AlertType = 'success' | 'warning' | 'error' | 'info';

interface AlertProps {
  type: AlertType;
  title?: string;
  message: string;
  className?: string;
  showIcon?: boolean;
  dismissible?: boolean;
  onDismiss?: () => void;
}

const alertStyles = {
  success: {
    container: 'bg-green-50 border-l-4 border-green-400 dark:bg-green-900/20 dark:border-green-600',
    icon: 'text-green-400',
    title: 'text-green-800 dark:text-green-200',
    message: 'text-green-700 dark:text-green-300',
  },
  warning: {
    container: 'bg-yellow-50 border-l-4 border-yellow-400 dark:bg-yellow-900/20 dark:border-yellow-600',
    icon: 'text-yellow-400',
    title: 'text-yellow-800 dark:text-yellow-200',
    message: 'text-yellow-700 dark:text-yellow-300',
  },
  error: {
    container: 'bg-red-50 border-l-4 border-red-400 dark:bg-red-900/20 dark:border-red-600',
    icon: 'text-red-400',
    title: 'text-red-800 dark:text-red-200',
    message: 'text-red-700 dark:text-red-300',
  },
  info: {
    container: 'bg-blue-50 border-l-4 border-blue-400 dark:bg-blue-900/20 dark:border-blue-600',
    icon: 'text-blue-400',
    title: 'text-blue-800 dark:text-blue-200',
    message: 'text-blue-700 dark:text-blue-300',
  },
};

const icons = {
  success: CheckCircleIcon,
  warning: ExclamationTriangleIcon,
  error: XCircleIcon,
  info: InformationCircleIcon,
};

export const Alert: React.FC<AlertProps> = ({
  type,
  title,
  message,
  className,
  showIcon = true,
  dismissible = false,
  onDismiss,
}) => {
  const styles = alertStyles[type];
  const Icon = icons[type];

  return (
    <div className={cn('p-4', styles.container, className)}>
      <div className="flex">
        {showIcon && (
          <div className="flex-shrink-0">
            <Icon className={cn('h-5 w-5', styles.icon)} />
          </div>
        )}
        <div className={cn('ml-3', { 'ml-0': !showIcon })}>
          {title && (
            <h3 className={cn('text-sm font-medium', styles.title)}>
              {title}
            </h3>
          )}
          <div className={cn('mt-2 text-sm', styles.message)}>
            <p>{message}</p>
          </div>
        </div>
        {dismissible && onDismiss && (
          <div className="ml-auto pl-3">
            <button
              onClick={onDismiss}
              className={cn('inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2', {
                'text-green-500 hover:bg-green-100 focus:ring-green-600': type === 'success',
                'text-yellow-500 hover:bg-yellow-100 focus:ring-yellow-600': type === 'warning',
                'text-red-500 hover:bg-red-100 focus:ring-red-600': type === 'error',
                'text-blue-500 hover:bg-blue-100 focus:ring-blue-600': type === 'info',
              })}
            >
              <span className="sr-only">Dismiss</span>
              <XCircleIcon className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};