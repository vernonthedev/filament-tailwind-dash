import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  const sizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  };

  const textSizeClasses = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${sizeClasses[size]} rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold shadow-lg overflow-hidden`}>
        <img
          src="/assets/logos/devnova.png"
          alt="DevNova"
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback: show DN text if image fails
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = '<span class="text-xs font-bold">DN</span>';
            }
          }}
        />
      </div>
      {showText && (
        <span className={`font-semibold tracking-tight text-gray-900 dark:text-white ${textSizeClasses[size]}`}>
          DevNova
        </span>
      )}
    </div>
  );
};