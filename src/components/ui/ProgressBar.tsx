import { type HTMLAttributes, forwardRef } from 'react';
import { cn } from '../../utils/helpers';

interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  animated?: boolean;
  color?: string;
}

const sizeStyles: Record<string, string> = {
  sm: 'h-1',
  md: 'h-2',
  lg: 'h-3',
};

export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ className, value, max = 100, size = 'md', showValue = false, animated = true, color, ...props }, ref) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        <div
          className={cn(
            'w-full bg-navy-700/50 rounded-full overflow-hidden',
            sizeStyles[size]
          )}
        >
          <div
            className={cn(
              'h-full rounded-full bg-gradient-to-r from-accent-500 to-primary-500',
              animated && 'transition-all duration-1000 ease-out'
            )}
            style={{ width: animated ? `${percentage}%` : 0 }}
          />
        </div>
        {showValue && (
          <span className="text-xs text-navy-400 mt-1 block text-right">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';
