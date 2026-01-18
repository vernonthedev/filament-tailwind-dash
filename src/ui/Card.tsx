import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`
        rounded-lg border border-border/70 bg-surface
        shadow-soft
        dark:border-border-dark/70 dark:bg-surface-dark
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
    <div className="flex items-start justify-between gap-3 border-b border-border/70 px-4 py-3 text-sm dark:border-border-dark/70">
      <div className="space-y-0.5">
        {title && (
          <h3 className="text-[0.9rem] font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-[0.78rem] text-muted dark:text-muted-dark">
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
    <div className={`px-4 py-3 text-[0.84rem] text-slate-700 dark:text-slate-200 ${className}`}>
      {children}
    </div>
  );
};