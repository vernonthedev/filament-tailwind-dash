import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`
        rounded-xl bg-white shadow-lg ring-1 ring-gray-200
        dark:bg-gray-800 dark:ring-gray-700 dark:shadow-2xl
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export const CardHeader: React.FC<{ title?: string; description?: string; actions?: React.ReactNode }> = ({
  title,
  description,
  actions,
}) => {
  if (!title && !description && !actions) return null;

  return (
    <div className="flex items-start justify-between gap-4 px-4 py-5 sm:px-6">
      <div className="space-y-1">
        {title && (
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="shrink-0">{actions}</div>}
    </div>
  );
};

export const CardBody: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`px-4 py-5 sm:px-6 ${className}`}>
      {children}
    </div>
  );
};